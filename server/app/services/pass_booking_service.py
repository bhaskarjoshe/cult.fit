from app.config.logger import logger
from app.models.passes import Pass
from app.models.passes import PassBooking
from app.schemas.pass_booking import DuplicateBooking
from app.schemas.pass_booking import PassBookingCreate
from fastapi import HTTPException
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session


def create_pass_booking(db: Session, booking: PassBookingCreate, user_id: int):
    try:
        # 1. Check pass existence
        existing_pass = db.query(Pass).filter(Pass.id == booking.pass_id).first()
        if not existing_pass:
            logger.error(f"Invalid pass_id: {booking.pass_id}")
            raise HTTPException(status_code=404, detail="Not Found")

        # 2. Check duplicate booking
        existing_booking = (
            db.query(PassBooking)
            .filter(
                PassBooking.user_id == user_id,
                PassBooking.pass_id == booking.pass_id,
            )
            .first()
        )
        if existing_booking:
            logger.error(
                f"Duplicate booking attempt: user_id={user_id}, pass_id={booking.pass_id}"
            )
            return DuplicateBooking(message="Pass already booked")

        # 3. Create new booking
        db_booking = PassBooking(
            user_id=user_id,
            pass_id=booking.pass_id,
            city=booking.city,
            start_date=booking.start_date,
            amount=booking.amount,
            selected_plan=booking.selected_plan,
        )

        db.add(db_booking)
        db.commit()
        db.refresh(db_booking)

        logger.info(
            f"Pass booking created successfully: booking_id={db_booking.id}, user_id={user_id}, pass_id={booking.pass_id}"
        )
        return db_booking

    except HTTPException:
        raise  # re-raise so FastAPI handles it properly
    except SQLAlchemyError as e:
        db.rollback()
        logger.error(f"Database error while creating booking: {str(e)}")
        return None
    except Exception as e:
        db.rollback()
        logger.error(f"Unexpected error while creating booking: {str(e)}")
        return None


def get_user_pass_bookings(db: Session, user_id: int):
    try:
        bookings = db.query(PassBooking).filter(PassBooking.user_id == user_id).all()
        logger.info(f"Fetched {len(bookings)} bookings for user_id={user_id}")
        return bookings
    except SQLAlchemyError as e:
        logger.error(f"Database error while fetching bookings: {str(e)}")
        return []
    except Exception as e:
        logger.error(f"Unexpected error while fetching bookings: {str(e)}")
        return []
