from sqlalchemy import Column, Integer, String, Text, DECIMAL, TIMESTAMP, func
from app.config.db import Base


class Center(Base):
    __tablename__ = "centers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    address = Column(Text, nullable=False)
    city = Column(String(50), nullable=False)
    latitude = Column(DECIMAL(10, 8))
    longitude = Column(DECIMAL(11, 8))
    contact = Column(String(20))
    created_at = Column(TIMESTAMP, server_default=func.now())
