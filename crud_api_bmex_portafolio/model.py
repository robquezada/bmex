#definicion de las tablas ded la base de datos con sus canmpos y tipos
#usar una clase por cada tabla

from sqlalchemy import Column, Integer, String, Float, Date
from config import Base
from sqlalchemy import PrimaryKeyConstraint

class Portafolio(Base):
    __tablename__ = 'portafolio'

    id          = Column(Integer,primary_key=True)
    ticker      = Column(String)
    cantidad      = Column(Integer)
    costo      = Column(Float)
    preciomercado   = Column(Float)
    valuacion    = Column(Float)
    
    

