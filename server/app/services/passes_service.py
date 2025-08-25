from app.models.passes import Pass
from sqlalchemy.orm import Session


def get_all_passes(db: Session):
    return db.query(Pass).all()


def get_pass_by_id(pass_id: int, db: Session):
    return db.query(Pass).filter(Pass.id == pass_id).first()
