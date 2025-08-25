import pytest
from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.services.booking_service import (
    create_booking_service,
    get_all_bookings_service,
    cancel_booking_service,
)
from app.models.user import User
from app.models.center import Center
from app.models.booking import Booking
from app.schemas.booking import BookingCreate


# ---------------------------
# Fixtures
# ---------------------------
@pytest.fixture
def sample_center(db_session: Session) -> Center:
    """Create a sample center for testing bookings"""
    center = Center(
        name="Test Center",
        address="123 Test St",
        city="Testville",
        latitude=12.34,
        longitude=56.78,
        contact="123-456-7890",
    )
    db_session.add(center)
    db_session.commit()
    db_session.refresh(center)
    return center


@pytest.fixture
def another_user(db_session: Session) -> User:
    """Another user for cross-user booking tests"""
    user = User(
        name="Other User",
        email="otheruser@example.com",
        password="hashedpassword",
    )
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)
    return user


@pytest.fixture
def sample_booking_create(sample_center: Center) -> BookingCreate:
    """Sample BookingCreate schema for testing"""
    return BookingCreate(
        center_id=sample_center.id,
        day="Monday",
        time="6:00 PM",
        status="confirmed",
    )


# ---------------------------
# Create Booking Tests
# ---------------------------
class TestCreateBooking:
    """Test cases for creating a booking"""

    def test_create_booking_success(
        self, db_session: Session, created_user: User, sample_booking_create: BookingCreate
    ):
        booking = create_booking_service(
            sample_booking_create, db_session, created_user.id
        )
        assert booking is not None
        assert booking.user_id == created_user.id

    def test_create_duplicate_booking_same_user(
        self, db_session: Session, created_user: User, sample_booking_create: BookingCreate
    ):
        create_booking_service(sample_booking_create, db_session, created_user.id)

        with pytest.raises(HTTPException) as exc_info:
            create_booking_service(sample_booking_create, db_session, created_user.id)

        assert exc_info.value.status_code == 400
        assert "Booking already exists" in str(exc_info.value.detail)

    def test_create_booking_invalid_center(self, db_session: Session, created_user: User):
        invalid_booking = BookingCreate(
            center_id=999,
            day="Monday",
            time="6:00 PM",
            status="confirmed",
        )
        with pytest.raises(HTTPException) as exc_info:
            create_booking_service(invalid_booking, db_session, created_user.id)

        assert exc_info.value.status_code == 404
        assert "Center not found" in str(exc_info.value.detail)

    def test_create_booking_invalid_user(
        self, db_session: Session, sample_booking_create: BookingCreate
    ):
        with pytest.raises(HTTPException) as exc_info:
            create_booking_service(sample_booking_create, db_session, user_id=999)

        assert exc_info.value.status_code == 404
        assert "User not found" in str(exc_info.value.detail)

    def test_create_duplicate_booking_different_users(
        self, db_session: Session, created_user: User, another_user: User, sample_booking_create: BookingCreate
    ):
        """Depending on business rules: either allowed or should raise error"""
        create_booking_service(sample_booking_create, db_session, created_user.id)

        # Try booking same slot with another user
        booking = create_booking_service(sample_booking_create, db_session, another_user.id)

        assert booking is not None
        assert booking.user_id == another_user.id


# ---------------------------
# Get All Bookings Tests
# ---------------------------
class TestGetAllBookings:
    """Test cases for getting all bookings for a user"""

    def test_get_all_bookings_success(
        self, db_session: Session, created_user: User, sample_booking_create: BookingCreate
    ):
        create_booking_service(sample_booking_create, db_session, created_user.id)

        bookings = get_all_bookings_service(db_session, created_user.id)
        assert len(bookings) == 1
        assert bookings[0].user_id == created_user.id

    def test_get_all_bookings_no_bookings(self, db_session: Session, created_user: User):
        bookings = get_all_bookings_service(db_session, created_user.id)
        assert len(bookings) == 0


# ---------------------------
# Cancel Booking Tests
# ---------------------------
class TestCancelBooking:
    """Test cases for canceling a booking"""

    def test_cancel_booking_success(
        self, db_session: Session, created_user: User, sample_booking_create: BookingCreate
    ):
        booking = create_booking_service(sample_booking_create, db_session, created_user.id)
        response = cancel_booking_service(booking.id, db_session)
        assert response["message"] == "Booking cancelled successfully"

    def test_cancel_nonexistent_booking(self, db_session: Session):
        with pytest.raises(HTTPException) as exc_info:
            cancel_booking_service(999, db_session)
        assert exc_info.value.status_code == 404
        assert "Booking not found" in str(exc_info.value.detail)


# ---------------------------
# Integration Test
# ---------------------------
class TestBookingServiceIntegration:
    """Integration tests for the booking service workflow"""

    def test_create_and_cancel_booking_workflow(
        self, db_session: Session, created_user: User, sample_booking_create: BookingCreate
    ):
        booking = create_booking_service(sample_booking_create, db_session, created_user.id)
        assert booking is not None

        bookings = get_all_bookings_service(db_session, created_user.id)
        assert len(bookings) == 1

        cancel_booking_service(booking.id, db_session)
        bookings_after_cancel = get_all_bookings_service(db_session, created_user.id)
        assert len(bookings_after_cancel) == 0
