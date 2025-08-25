from app.config.db import get_db
from app.config.security import get_current_user
from app.models.user import User
from app.schemas.auth import LoginRequest, TokenResponse
from app.schemas.user import UserCreate, UserProfileResponse
from app.services.auth_service import get_user_profile, login_user, signup_user
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

router = APIRouter()


@router.post("/signup", response_model=TokenResponse)
def signup(user_data: UserCreate, db: Session = Depends(get_db)):
    return signup_user(user_data, db)


@router.post("/login", response_model=TokenResponse)
def login(login_data: LoginRequest, db: Session = Depends(get_db)):
    return login_user(login_data.email, login_data.password, db)


@router.get("/profile", response_model=UserProfileResponse)
def profile(
    current_user: User = Depends(get_current_user),
):
    return get_user_profile(current_user)
