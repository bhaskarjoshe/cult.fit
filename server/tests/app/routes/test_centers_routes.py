import pytest
from app.models.center import Center
from fastapi.testclient import TestClient


@pytest.fixture
def setup_centers(db_session):
    """Fixture to create a set of test centers in the database."""
    centers_data = [
        {
            "name": "Cult HSR Layout",
            "address": "HSR Layout, Bangalore",
            "city": "Bangalore",
        },
        {
            "name": "Cult Koramangala",
            "address": "Koramangala, Bangalore",
            "city": "Bangalore",
        },
        {
            "name": "Cult Bandra",
            "address": "Bandra, Mumbai",
            "city": "Mumbai",
        },
    ]
    centers = [Center(**data) for data in centers_data]
    db_session.add_all(centers)
    db_session.commit()
    return centers


class TestCentersRoutes:
    """Test cases for the centers API routes."""

    def test_fetch_all_cities_success(self, client: TestClient, setup_centers):
        """Test successful retrieval of all unique cities."""
        response = client.get("/api/centers/cities")
        assert response.status_code == 200
        cities = response.json()
        assert isinstance(cities, list)
        assert sorted(cities) == sorted(["Bangalore", "Mumbai"])

    def test_fetch_all_cities_no_centers(self, client: TestClient):
        """Test fetching cities when there are no centers in the database."""
        response = client.get("/api/centers/cities")
        assert response.status_code == 200
        cities = response.json()
        assert isinstance(cities, list)
        assert len(cities) == 0

    def test_fetch_centers_in_city_success(self, client: TestClient, setup_centers):
        """Test successful retrieval of centers in a specific city."""
        response = client.get("/api/centers/Bangalore")
        assert response.status_code == 200
        centers = response.json()
        assert isinstance(centers, list)
        assert len(centers) == 2
        assert all(center["city"] == "Bangalore" for center in centers)
        center_names = {center["name"] for center in centers}
        assert center_names == {"Cult HSR Layout", "Cult Koramangala"}

    def test_fetch_centers_in_another_city_success(
        self, client: TestClient, setup_centers
    ):
        """Test successful retrieval of centers in another specific city."""
        response = client.get("/api/centers/Mumbai")
        assert response.status_code == 200
        centers = response.json()
        assert isinstance(centers, list)
        assert len(centers) == 1
        assert centers[0]["city"] == "Mumbai"
        assert centers[0]["name"] == "Cult Bandra"

    def test_fetch_centers_in_city_no_centers(self, client: TestClient, setup_centers):
        """Test fetching centers for a city that has no centers listed."""
        response = client.get("/api/centers/Delhi")
        assert response.status_code == 200
        centers = response.json()
        assert isinstance(centers, list)
        assert len(centers) == 0

    def test_fetch_centers_in_nonexistent_city(self, client: TestClient):
        """Test fetching centers for a city that does not exist."""
        response = client.get("/api/centers/NonExistentCity")
        assert response.status_code == 200
        centers = response.json()
        assert isinstance(centers, list)
        assert len(centers) == 0
