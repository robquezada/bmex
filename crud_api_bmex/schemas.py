from typing import List,Optional,Generic, TypeVar
from pydantic import BaseModel, Field
from pydantic.generics import GenericModel

T = TypeVar('T')

class ClienteSchema(BaseModel):
    id: Optional[int] = None
    nombre: Optional[str] = None
    correo: Optional[str] = None
    direccion: Optional[str] = None
    telefono: Optional[str] = None
    rfc: Optional[str] = None
    tipocuenta: Optional[str] = None
    tipoinversionista: Optional[str] = None
    fechainicio: Optional[str] = None
    actividadeconomica: Optional[str] = None
    paisresidencia: Optional[str] = None
    ingresopromedio: Optional[str] = None

class Config:
    orm_mode = True

class RequestCliente(BaseModel):
    parameter: ClienteSchema = Field(...)

class Response(GenericModel,Generic[T]):
    code: str
    status: str
    message: str
    result: Optional[T]
    

