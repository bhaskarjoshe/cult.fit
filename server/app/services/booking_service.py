from app.config.logger import logger
from app.models.booking import Booking
from app.models.center import Center
from app.models.user import User
from app.schemas.booking import BookingCreate
from fastapi import HTTPException
from sqlalchemy.orm import Session


def create_booking_service(
    booking: BookingCreate, db: Session, user_id: int
) -> Booking:
    logger.info(
        f"Attempting to create booking: user_id={user_id}, center_id={booking.center_id}, day={booking.day}, time={booking.time}"
    )

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        logger.error(f"Invalid user: {user_id}")
        raise HTTPException(status_code=404, detail="User not found")

    center = db.query(Center).filter(Center.id == booking.center_id).first()
    if not center:
        logger.error(f"Invalid center: {booking.center_id}")
        raise HTTPException(status_code=404, detail="Center not found")

    existing = (
        db.query(Booking)
        .filter(
            Booking.user_id == user_id,
            Booking.center_id == booking.center_id,
            Booking.day == booking.day,
            Booking.time == booking.time,
        )
        .first()
    )

    if existing:
        logger.warning(
            f"Duplicate booking detected for user {user_id} at center {booking.center_id}"
        )
        raise HTTPException(status_code=400, detail="Booking already exists")

    new_booking = Booking(
        user_id=user_id,
        center_id=booking.center_id,
        day=booking.day,
        time=booking.time,
        status=booking.status,
    )
    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)

    logger.info(f"Booking created successfully: booking_id={new_booking.id}")
    return new_booking


def get_all_bookings_service(db: Session, user_id: int) -> list[Booking]:
    logger.info("Fetching all bookings")

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        logger.error(f"Invalid user: {user_id}")
        raise HTTPException(status_code=404, detail="User not found")

    bookings = db.query(Booking).filter(Booking.user_id == user_id).all()
    logger.info(f"Total bookings fetched: {len(bookings)}")
    return bookings


def cancel_booking_service(booking_id: int, db: Session):
    logger.info(f"Attempting to cancel booking: booking_id={booking_id}")
    booking = db.query(Booking).filter(Booking.id == booking_id).first()

    if not booking:
        logger.error(f"Booking not found: booking_id={booking_id}")
        raise HTTPException(status_code=404, detail="Booking not found")

    db.delete(booking)
    db.commit()
    logger.info(f"Booking cancelled successfully: booking_id={booking_id}")
    return {"message": "Booking cancelled successfully"}
