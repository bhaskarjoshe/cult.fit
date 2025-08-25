from pydantic import ValidationError
import pytest
from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.services.auth_service import signup_user, login_user, get_user_profile
from app.models.user import User
from app.schemas.user import UserCreate
from app.config.security import verify_password


class TestSignupUser:
    """Test cases for user signup functionality"""

    def test_signup_user_success(
        self, db_session: Session, sample_user_create: UserCreate
    ):
        """Test successful user signup"""
        result = signup_user(sample_user_create, db_session)

        # Verify response structure
        assert "id" in result
        assert "message" in result
        assert "token" in result
        assert result["message"] == "User created successfully"

        # Verify user was created in database
        user = (
            db_session.query(User)
            .filter(User.email == sample_user_create.email)
            .first()
        )
        assert user is not None
        assert user.name == sample_user_create.name
        assert user.email == sample_user_create.email
        assert verify_password(sample_user_create.password, user.password)
        assert user.age == sample_user_create.age
        assert user.gender == sample_user_create.gender
        assert user.height == sample_user_create.height
        assert user.weight == sample_user_create.weight
        assert user.goal == sample_user_create.goal

    def test_signup_user_duplicate_email(
        self, db_session: Session, created_user: User, sample_user_create: UserCreate
    ):
        """Test signup with duplicate email should fail"""
        with pytest.raises(HTTPException) as exc_info:
            signup_user(sample_user_create, db_session)

        assert exc_info.value.status_code == 400
        assert "Email already registered" in str(exc_info.value.detail)

    def test_signup_user_minimal_data(self, db_session: Session):
        """Test signup with minimal required data"""
        minimal_user = UserCreate(
            name="Minimal User",
            email="minimal@example.com",
            password="password123",
            age=25,
            gender="male",
            height=170,
            weight=70,
            goal="fitness",
        )

        result = signup_user(minimal_user, db_session)

        assert "id" in result
        assert "token" in result

        # Verify user was created
        user = db_session.query(User).filter(User.email == minimal_user.email).first()
        assert user is not None
        assert user.name == minimal_user.name
        assert user.age == minimal_user.age
        assert user.gender == minimal_user.gender
        assert user.height == minimal_user.height
        assert user.weight == minimal_user.weight
        assert user.goal == minimal_user.goal


class TestLoginUser:
    """Test cases for user login functionality"""

    def test_login_user_success(
        self, db_session: Session, created_user: User, sample_user_data: dict
    ):
        """Test successful user login"""
        result = login_user(
            sample_user_data["email"], sample_user_data["password"], db_session
        )

        # Verify response structure
        assert "id" in result
        assert "message" in result
        assert "token" in result
        assert result["id"] == created_user.id
        assert result["message"] == "Login successful"
        assert isinstance(result["token"], str)
        assert len(result["token"]) > 0

    def test_login_user_invalid_email(self, db_session: Session):
        """Test login with non-existent email"""
        with pytest.raises(HTTPException) as exc_info:
            login_user("nonexistent@example.com", "password123", db_session)

        assert exc_info.value.status_code == 401
        assert "Invalid email or password" in str(exc_info.value.detail)

    def test_login_user_invalid_password(self, db_session: Session, created_user: User):
        """Test login with wrong password"""
        with pytest.raises(HTTPException) as exc_info:
            login_user(created_user.email, "wrongpassword", db_session)

        assert exc_info.value.status_code == 401
        assert "Invalid email or password" in str(exc_info.value.detail)

    def test_login_user_empty_password(self, db_session: Session, created_user: User):
        """Test login with empty password"""
        with pytest.raises(HTTPException) as exc_info:
            login_user(created_user.email, "", db_session)

        assert exc_info.value.status_code == 401
        assert "Invalid email or password" in str(exc_info.value.detail)


class TestGetUserProfile:
    """Test cases for get user profile functionality"""

    def test_get_user_profile_success(self, created_user: User):
        """Test successful profile retrieval"""
        result = get_user_profile(created_user)

        # Should return the user object itself
        assert result == created_user
        assert result.id == created_user.id
        assert result.email == created_user.email
        assert result.name == created_user.name

    def test_get_user_profile_none_user(self):
        """Test profile retrieval with None user"""
        with pytest.raises(HTTPException) as exc_info:
            get_user_profile(None)

        assert exc_info.value.status_code == 401
        assert "Not authenticated" in str(exc_info.value.detail)


class TestAuthServiceIntegration:
    """Integration tests for auth service workflows"""

    def test_signup_then_login_workflow(
        self,
        db_session: Session,
        sample_user_create: UserCreate,
        sample_user_data: dict,
    ):
        """Test complete signup -> login workflow"""
        # First signup
        signup_result = signup_user(sample_user_create, db_session)
        assert "id" in signup_result
        assert "token" in signup_result

        # Then login with same credentials
        login_result = login_user(
            sample_user_data["email"], sample_user_data["password"], db_session
        )
        assert "id" in login_result
        assert "token" in login_result
        assert login_result["id"] == signup_result["id"]

    def test_signup_login_profile_workflow(
        self,
        db_session: Session,
        sample_user_create: UserCreate,
        sample_user_data: dict,
    ):
        """Test complete signup -> login -> profile workflow"""
        # Signup
        signup_result = signup_user(sample_user_create, db_session)
        user_id = signup_result["id"]

        # Login
        login_result = login_user(
            sample_user_data["email"], sample_user_data["password"], db_session
        )
        assert login_result["id"] == user_id

        # Get profile
        user = db_session.query(User).filter(User.id == user_id).first()
        profile_result = get_user_profile(user)
        assert profile_result.id == user_id
        assert profile_result.email == sample_user_data["email"]


class TestAuthServiceEdgeCases:
    """Test edge cases and error scenarios"""

    def test_signup_with_sql_injection_attempt(self, db_session):
        """Test signup rejects SQL injection in email via validation"""
        with pytest.raises(ValidationError):
            UserCreate(
                name="Hacker",
                email="test'; DROP TABLE users; --@example.com",
                password="password123",
                age=30,
                gender="male",
                height=175,
                weight=70,
                goal="fitness",
            )

    def test_login_with_very_long_password(
        self, db_session: Session, created_user: User
    ):
        """Test login with extremely long password"""
        very_long_password = "a" * 1000

        with pytest.raises(HTTPException) as exc_info:
            login_user(created_user.email, very_long_password, db_session)

        assert exc_info.value.status_code == 401

    def test_signup_with_unicode_characters(self, db_session: Session):
        """Test signup with unicode characters in name"""
        unicode_user = UserCreate(
            name="测试用户",
            email="unicode@example.com",
            password="password123",
            age=28,
            gender="female",
            height=165,
            weight=60,
            goal="strength",
        )

        result = signup_user(unicode_user, db_session)
        assert "id" in result

        # Verify unicode name was stored correctly
        user = db_session.query(User).filter(User.email == unicode_user.email).first()
        assert user.name == "测试用户"
