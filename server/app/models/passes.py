from app.config.db import Base
from sqlalchemy import DECIMAL
from sqlalchemy import TIMESTAMP
from sqlalchemy import Column
from sqlalchemy import ForeignKey
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import func
from sqlalchemy.dialects.postgresql import JSON
from sqlalchemy.orm import relationship


class Pass(Base):
    __tablename__ = "passes"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    description = Column(Text, nullable=False)
    features = Column(JSON, nullable=True)

    price_24_month = Column(DECIMAL(10, 2), nullable=True)
    price_12_month = Column(DECIMAL(10, 2), nullable=True)
    price_6_month = Column(DECIMAL(10, 2), nullable=True)
    price_3_month = Column(DECIMAL(10, 2), nullable=True)
    price_1_month = Column(DECIMAL(10, 2), nullable=True)
    created_at = Column(TIMESTAMP, server_default=func.now())
    updated_at = Column(TIMESTAMP, server_default=func.now(), onupdate=func.now())


class PassBooking(Base):
    __tablename__ = "pass_bookings"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    pass_id = Column(Integer, ForeignKey("passes.id"), nullable=False)
    city = Column(String(100), nullable=False)
    start_date = Column(String, nullable=False)
    amount = Column(DECIMAL(10, 2), nullable=False)
    selected_plan = Column(String(50), nullable=False)
    created_at = Column(TIMESTAMP, server_default=func.now())
    updated_at = Column(TIMESTAMP, server_default=func.now(), onupdate=func.now())

    user = relationship("User", backref="pass_bookings")
    booked_pass = relationship("Pass", backref="bookings")
