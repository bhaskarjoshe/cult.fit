import pytest
from sqlalchemy.orm import Session

from app.services.centers_service import get_all_cities, get_all_centers_in_current_city
from app.models.center import Center
from app.schemas.center import CenterResponse


@pytest.fixture
def setup_centers(db_session: Session):
    """Fixture to create a set of sample centers in the database"""
    centers_data = [
        {"name": "Cult HSR Layout", "address": "123 HSR Main Rd", "city": "Bangalore"},
        {"name": "Cult Koramangala", "address": "456 Kora St", "city": "Bangalore"},
        {"name": "Cult Indiranagar", "address": "789 Indira Ave", "city": "Bangalore"},
        {"name": "Cult Bandra", "address": "101 Bandra West", "city": "Mumbai"},
        {"name": "Cult Andheri", "address": "202 Andheri East", "city": "Mumbai"},
        {"name": "Cult Connaught Place", "address": "303 CP Circle", "city": "Delhi"},
    ]

    centers = [Center(**data) for data in centers_data]
    db_session.add_all(centers)
    db_session.commit()
    return centers


class TestGetAllCities:
    """Test cases for the get_all_cities service function"""

    def test_get_all_cities_success(self, db_session: Session, setup_centers):
        """Test that it returns a distinct list of cities"""
        cities = get_all_cities(db_session)
        assert isinstance(cities, list)
        assert len(cities) == 3
        assert sorted(cities) == sorted(["Bangalore", "Mumbai", "Delhi"])

    def test_get_all_cities_no_centers(self, db_session: Session):
        """Test behavior when there are no centers in the database"""
        cities = get_all_cities(db_session)
        assert isinstance(cities, list)
        assert len(cities) == 0


class TestGetAllCentersInCity:
    """Test cases for the get_all_centers_in_current_city service function"""

    def test_get_centers_in_city_success(self, db_session: Session, setup_centers):
        """Test fetching all centers for a city that has multiple centers"""
        centers = get_all_centers_in_current_city("Bangalore", db_session)
        assert isinstance(centers, list)
        assert len(centers) == 3
        for center in centers:
            assert isinstance(center, CenterResponse)
            assert center.city == "Bangalore"

    def test_get_centers_in_another_city(self, db_session: Session, setup_centers):
        """Test fetching centers for another city"""
        centers = get_all_centers_in_current_city("Mumbai", db_session)
        assert len(centers) == 2
        assert centers[0].city == "Mumbai"

    def test_get_centers_in_nonexistent_city(self, db_session: Session, setup_centers):
        """Test fetching centers for a city that has no centers"""
        centers = get_all_centers_in_current_city("Chennai", db_session)
        assert isinstance(centers, list)
        assert len(centers) == 0

    def test_get_centers_response_schema(self, db_session: Session, setup_centers):
        """Test that the response objects match the CenterResponse schema"""
        centers = get_all_centers_in_current_city("Delhi", db_session)
        assert len(centers) == 1
        center = centers[0]
        assert isinstance(center, CenterResponse)
        assert hasattr(center, 'id')
        assert hasattr(center, 'name')
        assert hasattr(center, 'address')
        assert center.name == "Cult Connaught Place"
