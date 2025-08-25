import pytest
from app.models.passes import Pass
from fastapi.testclient import TestClient



@pytest.fixture
def created_pass(db_session):
    """Fixture to create a test pass in the database."""
    new_pass = Pass(
        name="Test Pass",
        description="A pass for testing purposes",
        price_1_month=1000.00,
        price_3_month=2500.00,
    )
    db_session.add(new_pass)
    db_session.commit()
    db_session.refresh(new_pass)
    return new_pass


@pytest.fixture
def sample_pass_booking_data(created_pass):
    return {
        "pass_id": created_pass.id,
        "city": "TestCity",
        "start_date": "2025-08-21",
        "amount": float(created_pass.price_1_month),
        "selected_plan": "1_month",
    }


class TestPassBookingRoutes:
    """Test cases for the pass booking API routes."""

    def test_create_pass_booking_success(
        self, authenticated_client: TestClient, sample_pass_booking_data
    ):
        response = authenticated_client.post(
            "/api/pass_booking/", json=sample_pass_booking_data
        )
        assert response.status_code == 200
        data = response.json()
        assert data["pass_id"] == sample_pass_booking_data["pass_id"]
        assert "id" in data
        assert "created_at" in data
        assert "updated_at" in data

    def test_create_pass_booking_unauthorized(
        self, client: TestClient, sample_pass_booking_data
    ):
        """Test that creating a pass booking without authentication fails."""
        response = client.post("/api/pass_booking/", json=sample_pass_booking_data)
        assert response.status_code == 401

    def test_create_pass_booking_duplicate(
        self, authenticated_client: TestClient, sample_pass_booking_data
    ):
        """Test creating a duplicate pass booking for the same user and pass."""
        # First booking
        response1 = authenticated_client.post(
            "/api/pass_booking/", json=sample_pass_booking_data
        )
        assert response1.status_code == 200

        # Duplicate booking
        response2 = authenticated_client.post(
            "/api/pass_booking/", json=sample_pass_booking_data
        )
        assert response2.status_code == 200  # The endpoint returns a special object
        data = response2.json()
        assert data["message"] == "Pass already booked"

    def test_get_user_pass_booking_success(
        self, authenticated_client: TestClient, sample_pass_booking_data
    ):
        """Test successful retrieval of user's pass booking."""
        # Create a booking first
        authenticated_client.post("/api/pass_booking/", json=sample_pass_booking_data)

        response = authenticated_client.get("/api/pass_booking/")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) >= 1
        assert data[0]["pass_id"] == sample_pass_booking_data["pass_id"]

    def test_get_user_pass_booking_no_booking(self, authenticated_client: TestClient):
        """Test retrieving pass booking when the user has none."""
        response = authenticated_client.get("/api/pass_booking/")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) == 0

    def test_get_user_pass_booking_unauthorized(self, client: TestClient):
        """Test that retrieving pass booking without authentication fails."""
        response = client.get("/api/pass_booking/")
        assert response.status_code == 401
