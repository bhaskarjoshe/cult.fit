from datetime import date

import pytest
from app.models.center import Center
from fastapi.testclient import TestClient


@pytest.fixture
def sample_booking_data(created_center):
    return {
        "center_id": created_center.id,
        "day": "2025-08-21",
        "time": "10:00",
        "status": "confirmed",
    }


@pytest.fixture
def created_center(db_session):
    """Fixture to create a test center in the database."""
    center = Center(
        name="Test Center",
        address="123 Test Street",
        city="TestCity",
        latitude=12.9716,
        longitude=77.5946,
        contact="1234567890",
    )
    db_session.add(center)
    db_session.commit()
    db_session.refresh(center)
    return center


@pytest.fixture
def created_booking(authenticated_client, sample_booking_data, created_center):
    """Fixture to create a booking in the test database."""
    response = authenticated_client.post("/api/bookings/", json=sample_booking_data)
    assert response.status_code == 200, f"Failed to create booking: {response.json()}"
    return response.json()


class TestBookingsRoutes:
    """Test cases for the bookings API routes."""

    def test_create_booking_success(
        self, authenticated_client: TestClient, sample_booking_data
    ):
        """Test successful booking creation via the POST / endpoint."""
        response = authenticated_client.post("/api/bookings/", json=sample_booking_data)
        assert response.status_code == 200
        data = response.json()
        assert data["center_id"] == sample_booking_data["center_id"]
        assert data["day"] == sample_booking_data["day"]
        assert data["time"] == sample_booking_data["time"]
        assert "id" in data
        assert "user_id" in data

    def test_create_booking_unauthorized(self, client: TestClient, sample_booking_data):
        """Test that creating a booking without authentication fails."""
        response = client.post("/api/bookings/", json=sample_booking_data)
        assert response.status_code == 401
        assert response.json() == {"detail": "Authorization header missing or invalid"}

    def test_create_booking_invalid_data(self, authenticated_client: TestClient):
        """Test booking creation with invalid data should return 422."""
        invalid_data = {
            "center_id": "invalid",
            "day": "invalid-date",
            "time": "invalid-time",
        }
        response = authenticated_client.post("/api/bookings/", json=invalid_data)
        assert response.status_code == 422

    def test_create_booking_duplicate(
        self, authenticated_client: TestClient, sample_booking_data, created_booking
    ):
        """Test that creating a duplicate booking fails."""
        response = authenticated_client.post("/api/bookings/", json=sample_booking_data)
        assert response.status_code == 400
        assert response.json() == {"detail": "Booking already exists"}

    def test_create_booking_invalid_center(
        self, authenticated_client: TestClient, sample_booking_data
    ):
        """Test booking creation with non-existent center."""
        invalid_data = sample_booking_data.copy()
        invalid_data["center_id"] = 99999
        response = authenticated_client.post("/api/bookings/", json=invalid_data)
        assert response.status_code == 404
        assert response.json() == {"detail": "Center not found"}

    def test_get_bookings_success(
        self, authenticated_client: TestClient, created_booking
    ):
        """Test successful retrieval of user bookings via GET / endpoint."""
        response = authenticated_client.get("/api/bookings/")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) >= 1
        booking = data[0]
        assert "id" in booking
        assert "center_id" in booking
        assert "day" in booking
        assert "time" in booking
        assert "user_id" in booking

    def test_get_bookings_no_bookings(self, authenticated_client: TestClient):
        """Test retrieval of bookings when user has no bookings."""
        response = authenticated_client.get("/api/bookings/")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) == 0

    def test_get_bookings_unauthorized(self, client: TestClient):
        """Test that getting bookings without authentication fails."""
        response = client.get("/api/bookings/")
        assert response.status_code == 401
        assert response.json() == {"detail": "Authorization header missing or invalid"}

    def test_cancel_booking_success(
        self, authenticated_client: TestClient, created_booking: dict
    ):
        """Test successful booking cancellation via DELETE /{booking_id} endpoint."""
        booking_id = created_booking["id"]
        response = authenticated_client.delete(f"/api/bookings/{booking_id}")
        assert response.status_code == 200
        data = response.json()
        assert data["message"] == "Booking cancelled successfully"

    def test_cancel_booking_unauthorized(self, client: TestClient):
        """Test that cancelling a booking without authentication fails."""
        response = client.delete("/api/bookings/1")
        assert response.status_code == 401
        assert response.json() == {"detail": "Authorization header missing or invalid"}

    def test_cancel_booking_not_found(self, authenticated_client: TestClient):
        """Test cancelling a non-existent booking."""
        response = authenticated_client.delete("/api/bookings/99999")
        assert response.status_code == 404
        assert response.json() == {"detail": "Booking not found"}

    def test_cancel_booking_invalid_id(self, authenticated_client: TestClient):
        """Test cancelling a booking with invalid ID format."""
        response = authenticated_client.delete("/api/bookings/invalid")
        assert response.status_code == 422  # Validation error for invalid int

    def test_booking_workflow_integration(
        self, authenticated_client: TestClient, sample_booking_data
    ):
        """Test complete booking workflow: create, get, cancel."""
        # Create booking
        create_response = authenticated_client.post(
            "/api/bookings/", json=sample_booking_data
        )
        assert create_response.status_code == 200
        booking_data = create_response.json()
        booking_id = booking_data["id"]

        # Get bookings and verify it's there
        get_response = authenticated_client.get("/api/bookings/")
        assert get_response.status_code == 200
        bookings = get_response.json()
        assert len(bookings) >= 1
        assert any(booking["id"] == booking_id for booking in bookings)

        # Cancel booking
        cancel_response = authenticated_client.delete(f"/api/bookings/{booking_id}")
        assert cancel_response.status_code == 200
        assert cancel_response.json()["message"] == "Booking cancelled successfully"

        # Verify booking is cancelled (should not appear in get bookings)
        final_get_response = authenticated_client.get("/api/bookings/")
        assert final_get_response.status_code == 200
        final_bookings = final_get_response.json()
        assert not any(booking["id"] == booking_id for booking in final_bookings)
