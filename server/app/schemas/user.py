from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional


class UserBase(BaseModel):
    name: str
    email: EmailStr
    age: Optional[int]
    gender: Optional[str]
    height: Optional[float]
    weight: Optional[float]
    goal: Optional[str]


class UserCreate(UserBase):
    password: str


class UserResponse(UserBase):
    id: int

    model_config = ConfigDict(from_attributes=True)


class UserProfileResponse(BaseModel):
    id: int
    name: str
    email: str
    age: Optional[int] = None
    gender: Optional[str] = None
    height: Optional[float] = None
    weight: Optional[float] = None
    goal: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)
