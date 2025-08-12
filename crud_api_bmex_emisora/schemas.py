from typing import List,Optional,Generic, TypeVar
from pydantic import BaseModel, Field
from pydantic.generics import GenericModel
from decimal import Decimal

T = TypeVar('T')

class EmisoraSchema(BaseModel):
    id_emsiora: Optional[int] = None
    ticker: Optional[str] = None
    mercado: Optional[str] = None
    pais: Optional[str] = None
    tipo: Optional[str] = None

    class Config:
        orm_mode = True


class CarteraSchema(BaseModel):
    id: int
    ticker: str
    cantidad: Optional[Decimal] = None
    costo: Optional[Decimal] = None
    preciomercado: Optional[Decimal] = None
    valuacion: Optional[Decimal] = None

    class Config:
        orm_mode = True


class CarteraCreate(BaseModel):
    id: int
    ticker: str
    cantidad: Optional[Decimal] = None
    costo: Optional[Decimal] = None
    preciomercado: Optional[Decimal] = None
    valuacion: Optional[Decimal] = None


class CarteraUpdate(BaseModel):
    cantidad: Optional[Decimal] = None
    costo: Optional[Decimal] = None
    preciomercado: Optional[Decimal] = None
    valuacion: Optional[Decimal] = None


class Response(GenericModel,Generic[T]):
    code: str
    status: str
    message: str
    result: Optional[T]
    

class RequestEmisora(BaseModel):
    parameter: EmisoraSchema = Field(...)

class RequestCartera(BaseModel):
    parameter: CarteraSchema = Field(...)
