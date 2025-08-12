from typing import List,Optional,Generic, TypeVar
from pydantic import BaseModel, Field
from pydantic.generics import GenericModel

T = TypeVar('T')

class PortafolioSchema(BaseModel):
    id: Optional[int] = None
    ticker: Optional[str] = None
    cantidad: Optional[int] = None
    costo: Optional[float] = None
    preciomercado: Optional[float] = None
    valuacion: Optional[float] = None


class Config:
    orm_mode = True


class Response(GenericModel,Generic[T]):
    code: str
    status: str
    message: str
    result: Optional[T]
    

class RequestPortafolio(BaseModel):
    parameter: PortafolioSchema = Field(...)
