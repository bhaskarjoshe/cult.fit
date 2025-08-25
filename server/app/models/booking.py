from app.config.db import Base
from sqlalchemy import (
    TIMESTAMP,
    Column,
    ForeignKey,
    Integer,
    String,
    UniqueConstraint,
    func,
)
from sqlalchemy.orm import relationship


class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False
    )

    center_id = Column(
        Integer, ForeignKey("centers.id", ondelete="CASCADE"), nullable=False
    )

    day = Column(String(20), nullable=False)   # e.g. "Monday"
    time = Column(String(20), nullable=False)  # e.g. "6:00 PM"
    status = Column(String(20), default="confirmed")
    created_at = Column(TIMESTAMP, server_default=func.now())

    __table_args__ = (
        UniqueConstraint("user_id", "center_id", "day", "time", name="unique_booking"),
    )

    user = relationship("User", backref="bookings")
    center = relationship("Center", backref="bookings")
