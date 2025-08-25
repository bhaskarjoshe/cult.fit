from typing import List
from typing import Optional

from pydantic import BaseModel
from pydantic import ConfigDict


class PassResponse(BaseModel):
    id: int
    name: str
    description: Optional[str]
    features: Optional[List[str]]
    price_24_month: Optional[float]
    price_12_month: Optional[float]
    price_6_month: Optional[float]
    price_3_month: Optional[float]
    price_1_month: Optional[float]

    model_config = ConfigDict(from_attributes=True)
