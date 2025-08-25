import pytest
import os
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.pool import StaticPool

from app.main import app
from app.config.db import Base, get_db
from app.models.user import User
from app.config.security import get_password_hash, create_access_token
from app.schemas.user import UserCreate
from app.models.passes import Pass

# Test database URL (SQLite in-memory for fast tests)
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

# Create test engine
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)

TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def override_get_db():
    """Override database dependency for testing"""
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()


@pytest.fixture(scope="function")
def db_session():
    """Create a fresh database session for each test"""
    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()
        Base.metadata.drop_all(bind=engine)


@pytest.fixture(scope="function")
def client(db_session):
    """Create a test client with database override"""
    app.dependency_overrides[get_db] = lambda: db_session
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


@pytest.fixture
def sample_user_data():
    """Sample user data for testing"""
    return {
        "name": "Test User",
        "email": "test@example.com",
        "password": "testpassword123",
        "age": 25,
        "gender": "male",
        "height": 175.5,
        "weight": 70.0,
        "goal": "weight_loss"
    }


@pytest.fixture
def sample_user_create(sample_user_data):
    """Sample UserCreate schema for testing"""
    return UserCreate(**sample_user_data)


@pytest.fixture
def created_user(db_session, sample_user_data):
    """Create a user in the database for testing"""
    hashed_password = get_password_hash(sample_user_data["password"])
    user = User(
        name=sample_user_data["name"],
        email=sample_user_data["email"],
        password=hashed_password,
        age=sample_user_data["age"],
        gender=sample_user_data["gender"],
        height=sample_user_data["height"],
        weight=sample_user_data["weight"],
        goal=sample_user_data["goal"]
    )
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)
    return user


@pytest.fixture
def auth_token(created_user):
    """Generate auth token for testing protected endpoints"""
    return create_access_token(data={"sub": str(created_user.id)})


@pytest.fixture
def auth_headers(auth_token):
    """Generate authorization headers for testing"""
    return {"Authorization": f"Bearer {auth_token}"}


@pytest.fixture
def authenticated_client(client, auth_headers):
    """Client with authentication headers pre-configured"""
    client.headers.update(auth_headers)
    return client


# Test data fixtures for different scenarios
@pytest.fixture
def invalid_user_data():
    """Invalid user data for testing validation"""
    return {
        "name": "",  # Invalid: empty name
        "email": "invalid-email",  # Invalid: not a proper email
        "password": "123",  # Invalid: too short
    }


@pytest.fixture
def duplicate_email_data(sample_user_data):
    """User data with duplicate email for testing"""
    return {
        **sample_user_data,
        "name": "Another User",
        "email": sample_user_data["email"]  # Same email as sample_user_data
    }


@pytest.fixture
def login_data():
    """Valid login data for testing"""
    return {
        "email": "test@example.com",
        "password": "testpassword123"
    }


@pytest.fixture
def invalid_login_data():
    """Invalid login data for testing"""
    return {
        "email": "test@example.com",
        "password": "wrongpassword"
    }


# Environment setup for tests
@pytest.fixture(autouse=True)
def setup_test_env():
    """Set up test environment variables"""
    os.environ.setdefault("SECRET_KEY", "test-secret-key-for-jwt-tokens")
    os.environ.setdefault("POSTGRES_DB_NAME", "test_db")
    os.environ.setdefault("POSTGRES_DB_USERNAME", "test_user")
    os.environ.setdefault("POSTGRES_DB_PASSWORD", "test_password")
    yield
    # Cleanup after tests if needed


@pytest.fixture
def setup_passes(db_session: Session):
    """Fixture to create sample passes in the database."""
    pass_data = [
        {
            "name": "Elite Pass",
            "description": "Access to all centers and classes",
            "features": ["All centers", "All classes", "Guest access"],
            "price_12_month": 15000.00,
            "price_6_month": 8000.00,
        },
        {
            "name": "Pro Pass",
            "description": "Access to most centers and classes",
            "features": ["Most centers", "Most classes"],
            "price_12_month": 12000.00,
            "price_6_month": 6500.00,
        },
        {
            "name": "Home Pass",
            "description": "Access to a single center",
            "features": ["Single center"],
            "price_12_month": 10000.00,
            "price_6_month": 5500.00,
        },
    ]
    passes = [Pass(**data) for data in pass_data]
    db_session.add_all(passes)
    db_session.commit()
    return passes
