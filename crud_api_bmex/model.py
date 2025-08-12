#definicion de las tablas ded la base de datos con sus canmpos y tipos
#usar una clase por cada tabla

from sqlalchemy import Column, Integer, String, Float, Date
from config import Base

class Cliente(Base):
    __tablename__ ='cliente'

    id          = Column(Integer,primary_key=True)
    nombre      = Column(String)
    correo      = Column(String)
    direccion   = Column(String)
    telefono    = Column(String)
    rfc         = Column(String)
    tipocuenta  = Column(String)
    tipoinversionista  = Column(String)
    fechainicio    = Column(Date)
    actividadeconomica = Column(String)
    paisresidencia = Column(String)
    ingresopromedio = Column(Float)

    


