import pytest
from app.models.passes import Pass
from fastapi.testclient import TestClient


@pytest.fixture
def setup_passes(db_session):
    """Fixture to create a set of test passes in the database."""
    passes_data = [
        {
            "name": "Cult Pass ELITE",
            "description": "Access to all Cult centers",
            "price_12_month": 15000.00,
        },
        {
            "name": "Cult Pass PRO",
            "description": "Access to all Pro gyms and Cult centers",
            "price_12_month": 12000.00,
        },
    ]
    passes = [Pass(**data) for data in passes_data]
    db_session.add_all(passes)
    db_session.commit()
    return passes


class TestPassesRoutes:
    """Test cases for the passes API routes."""

    def test_fetch_all_passes_success(self, client: TestClient, setup_passes):
        """Test successful retrieval of all available passes."""
        response = client.get("/api/passes/")
        assert response.status_code == 200
        passes = response.json()
        assert isinstance(passes, list)
        assert len(passes) == 2
        pass_names = {p["name"] for p in passes}
        assert pass_names == {"Cult Pass ELITE", "Cult Pass PRO"}

    def test_fetch_all_passes_no_passes(self, client: TestClient):
        """Test fetching passes when none are available in the database."""
        response = client.get("/api/passes/")
        assert response.status_code == 404
        assert response.json() == {"detail": "No passes available"}

    def test_fetch_pass_by_id_success(self, client: TestClient, setup_passes):
        """Test successful retrieval of a single pass by its ID."""
        pass_id = setup_passes[0].id
        response = client.get(f"/api/passes/{pass_id}")
        assert response.status_code == 200
        pass_data = response.json()
        assert pass_data["id"] == pass_id
        assert pass_data["name"] == "Cult Pass ELITE"

    def test_fetch_pass_by_id_not_found(self, client: TestClient):
        """Test fetching a pass with an ID that does not exist."""
        response = client.get("/api/passes/99999")
        assert response.status_code == 404
        assert response.json() == {"detail": "Pass not found"}

    def test_fetch_pass_by_id_invalid_id(self, client: TestClient):
        """Test fetching a pass with an invalid ID format."""
        response = client.get("/api/passes/invalid")
        assert response.status_code == 422  # Unprocessable Entity for validation error
