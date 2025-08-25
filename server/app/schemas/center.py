from pydantic import BaseModel, ConfigDict
from typing import Optional


class CenterBase(BaseModel):
    name: str
    address: str
    city: str
    latitude: Optional[float]
    longitude: Optional[float]
    contact: Optional[str]


class CenterCreate(CenterBase):
    pass


class CenterResponse(CenterBase):
    id: int

    model_config = ConfigDict(from_attributes=True)
