from app.config.logger import logger
from app.schemas.center import CenterResponse
from app.models import Center
from sqlalchemy.orm import Session


def get_all_cities(db: Session):
    try:
        logger.info("Fetching all distinct cities from centers table...")
        cities = db.query(Center.city).distinct().all()
        city_list = [city[0] for city in cities]
        logger.info(f"Found {len(city_list)} cities: {city_list}")
        return city_list
    except Exception as e:
        logger.error(f"Error fetching cities: {e}", exc_info=True)
        raise e


def get_all_centers_in_current_city(city: str, db: Session):
    try:
        logger.info(f"Fetching all centers in city: {city}")
        centers = db.query(Center).filter(Center.city == city).all()
        logger.info(f"Found {len(centers)} centers in {city}")
        return [CenterResponse.model_validate(center) for center in centers]
    except Exception as e:
        logger.error(f"Error fetching centers in {city}: {e}", exc_info=True)
        raise e
