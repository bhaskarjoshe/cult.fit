from app.schemas.center import CenterBase
from pydantic import BaseModel, ConfigDict


class BookingBase(BaseModel):
    center_id: int
    day: str
    time: str
    status: str = "confirmed"


class BookingCreate(BookingBase):
    pass


class BookingResponse(BookingBase):
    id: int
    user_id: int
    center: CenterBase

    model_config = ConfigDict(from_attributes=True)
