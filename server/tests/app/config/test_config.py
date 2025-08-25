import pytest
from app.config.security import create_access_token
from app.config.security import get_current_user
from app.config.security import get_password_hash
from app.config.security import verify_password
from app.models.user import User
from fastapi import HTTPException
from fastapi import Request
from sqlalchemy.orm import Session


def test_password_hashing_and_verification():
    """Test that password hashing and verification work correctly."""
    password = "strongpassword123"
    hashed_password = get_password_hash(password)

    assert hashed_password != password
    assert verify_password(password, hashed_password)
    assert not verify_password("wrongpassword", hashed_password)


def test_get_current_user_no_auth_header():
    """Test get_current_user when the Authorization header is missing."""
    mock_request = Request(scope={"type": "http", "headers": []})
    with pytest.raises(HTTPException) as exc_info:
        get_current_user(mock_request, db=None)
    assert exc_info.value.status_code == 401
    assert exc_info.value.detail == "Authorization header missing or invalid"


def test_get_current_user_invalid_token(db_session: Session):
    """Test get_current_user with a malformed or invalid token."""
    headers = {"Authorization": "Bearer invalidtoken"}
    mock_request = Request(scope={"type": "http", "headers": headers.items()})

    with pytest.raises(HTTPException) as exc_info:
        get_current_user(mock_request, db_session)
    assert exc_info.value.status_code == 401
    assert exc_info.value.detail == "Authorization header missing or invalid"


def test_get_current_user_user_not_found(db_session: Session):
    """Test get_current_user with a valid token for a non-existent user."""
    non_existent_user_id = 99999
    token = create_access_token(data={"sub": str(non_existent_user_id)})
    headers = [(b"authorization", f"Bearer {token}".encode())]  # lowercase key
    mock_request = Request(scope={"type": "http", "headers": headers})

    with pytest.raises(HTTPException) as exc_info:
        get_current_user(mock_request, db_session)
    assert exc_info.value.status_code == 401
    assert exc_info.value.detail == "User not found"


def test_get_current_user_success(db_session: Session, created_user: User):
    """Test successful user retrieval with a valid token."""
    token = create_access_token(data={"sub": str(created_user.id)})
    headers = [(b"authorization", f"Bearer {token}".encode())]
    mock_request = Request(scope={"type": "http", "headers": headers})

    user = get_current_user(mock_request, db_session)
    assert user.id == created_user.id
    assert user.email == created_user.email
