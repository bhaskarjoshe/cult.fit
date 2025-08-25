from app.config.db import get_db
from app.schemas.center import CenterResponse
from app.services.centers_service import get_all_centers_in_current_city, get_all_cities
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

router = APIRouter()


@router.get("/cities", response_model=list[str])
def fetch_all_cities(db: Session = Depends(get_db)):
    return get_all_cities(db)


@router.get("/{city}", response_model=list[CenterResponse])
def fetch_centers_in_city(city: str, db: Session = Depends(get_db)):
    return get_all_centers_in_current_city(city, db)
