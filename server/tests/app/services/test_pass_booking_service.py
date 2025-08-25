from app.models.passes import PassBooking
from app.schemas.pass_booking import DuplicateBooking
from app.schemas.pass_booking import PassBookingCreate
from app.services.pass_booking_service import create_pass_booking
from app.services.pass_booking_service import get_user_pass_bookings
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session


class TestCreatePassBooking:
    """Test cases for the create_pass_booking service function."""

    def test_create_pass_booking_success(
        self, db_session: Session, created_user, setup_passes
    ):
        booking_data = PassBookingCreate(
            pass_id=setup_passes[0].id,
            city="Test City",
            start_date="2024-01-01",
            amount=15000.00,
            selected_plan="12_month",
        )
        booking = create_pass_booking(db_session, booking_data, created_user.id)
        assert isinstance(booking, PassBooking)
        assert booking.user_id == created_user.id
        assert booking.pass_id == setup_passes[0].id

    def test_create_duplicate_pass_booking(
        self, db_session: Session, created_user, setup_passes
    ):
        booking_data = PassBookingCreate(
            pass_id=setup_passes[0].id,
            city="Test City",
            start_date="2024-01-01",
            amount=15000.00,
            selected_plan="12_month",
        )
        create_pass_booking(db_session, booking_data, created_user.id)
        duplicate_booking = create_pass_booking(
            db_session, booking_data, created_user.id
        )
        assert isinstance(duplicate_booking, DuplicateBooking)
        assert duplicate_booking.message == "Pass already booked"

    def test_create_pass_booking_database_error(
        self, db_session: Session, created_user, setup_passes, monkeypatch
    ):
        """Simulate SQLAlchemyError during commit."""
        booking_data = PassBookingCreate(
            pass_id=setup_passes[0].id,
            city="Test City",
            start_date="2024-01-01",
            amount=15000.00,
            selected_plan="12_month",
        )

        def raise_error(*args, **kwargs):
            raise SQLAlchemyError("Simulated DB error")

        monkeypatch.setattr(db_session, "commit", raise_error)
        booking = create_pass_booking(db_session, booking_data, created_user.id)
        assert booking is None

    def test_create_pass_booking_unexpected_error(
        self, db_session: Session, created_user, setup_passes, monkeypatch
    ):
        """Simulate unexpected exception during refresh."""
        booking_data = PassBookingCreate(
            pass_id=setup_passes[0].id,
            city="Test City",
            start_date="2024-01-01",
            amount=15000.00,
            selected_plan="12_month",
        )

        def raise_error(*args, **kwargs):
            raise Exception("Unexpected failure")

        monkeypatch.setattr(db_session, "refresh", raise_error)
        booking = create_pass_booking(db_session, booking_data, created_user.id)
        assert booking is None


class TestGetUserPassBookings:
    """Test cases for the get_user_pass_bookings service function."""

    def test_get_user_pass_bookings_success(
        self, db_session: Session, created_user, setup_passes
    ):
        booking_data = PassBookingCreate(
            pass_id=setup_passes[0].id,
            city="Test City",
            start_date="2024-01-01",
            amount=15000.00,
            selected_plan="12_month",
        )
        create_pass_booking(db_session, booking_data, created_user.id)

        bookings = get_user_pass_bookings(db_session, created_user.id)
        assert isinstance(bookings, list)
        assert len(bookings) == 1
        assert all(isinstance(b, PassBooking) for b in bookings)

    def test_get_user_pass_bookings_no_bookings(
        self, db_session: Session, created_user
    ):
        bookings = get_user_pass_bookings(db_session, created_user.id)
        assert isinstance(bookings, list)
        assert len(bookings) == 0

    def test_get_user_pass_bookings_database_error(
        self, db_session: Session, created_user, monkeypatch
    ):
        """Simulate DB error while fetching bookings."""

        def raise_error(*args, **kwargs):
            raise SQLAlchemyError("Simulated fetch error")

        monkeypatch.setattr(db_session, "query", raise_error)
        bookings = get_user_pass_bookings(db_session, created_user.id)
        assert bookings == []

    def test_get_user_pass_bookings_unexpected_error(
        self, db_session: Session, created_user, monkeypatch
    ):
        """Simulate unexpected error while fetching bookings."""

        def raise_error(*args, **kwargs):
            raise Exception("Unexpected failure")

        monkeypatch.setattr(db_session, "query", raise_error)
        bookings = get_user_pass_bookings(db_session, created_user.id)
        assert bookings == []
