from app.config.db import get_db
from app.config.logger import logger
from app.schemas.passes import PassResponse
from app.services.passes_service import get_all_passes
from app.services.passes_service import get_pass_by_id
from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from sqlalchemy.orm import Session

router = APIRouter()


@router.get("/", response_model=list[PassResponse])
def fetch_all_passes(db: Session = Depends(get_db)):
    try:
        passes = get_all_passes(db)
        if not passes:
            logger.warning("No passes found in database")
            raise HTTPException(status_code=404, detail="No passes available")
        logger.info("Fetched all passes successfully")
        return passes
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching passes: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")


@router.get("/{pass_id}", response_model=PassResponse)
def fetch_pass(pass_id: int, db: Session = Depends(get_db)):
    try:
        db_pass = get_pass_by_id(pass_id, db)
        if not db_pass:
            logger.warning(f"Pass with ID {pass_id} not found")
            raise HTTPException(status_code=404, detail="Pass not found")
        logger.info(f"Fetched pass with ID {pass_id}")
        return db_pass
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching pass {pass_id}: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")
