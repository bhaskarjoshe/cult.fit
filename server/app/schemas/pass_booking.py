from datetime import datetime

from pydantic import BaseModel
from pydantic import ConfigDict


class PassBookingBase(BaseModel):
    pass_id: int
    city: str
    start_date: str
    amount: float
    selected_plan: str


class PassBookingCreate(PassBookingBase):
    pass


class PassBookingResponse(PassBookingBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class DuplicateBooking(BaseModel):
    message: str
