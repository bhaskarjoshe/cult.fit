from app.config.db import get_db
from app.config.security import get_current_user
from app.models.user import User
from app.schemas.pass_booking import DuplicateBooking
from app.schemas.pass_booking import PassBookingCreate
from app.schemas.pass_booking import PassBookingResponse
from app.services.pass_booking_service import create_pass_booking
from app.services.pass_booking_service import get_user_pass_bookings
from fastapi import APIRouter
from fastapi import Depends
from sqlalchemy.orm import Session

router = APIRouter()


@router.post("/", response_model=PassBookingResponse | DuplicateBooking)
def create_booking(
    booking: PassBookingCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_pass_booking(db, booking, current_user.id)


@router.get("/", response_model=list[PassBookingResponse])
def read_user_bookings(
    db: Session = Depends(get_db), current_user: User = Depends(get_current_user)
):
    return get_user_pass_bookings(db, current_user.id)
