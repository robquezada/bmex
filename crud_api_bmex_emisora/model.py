#definicion de las tablas ded la base de datos con sus canmpos y tipos
#usar una clase por cada tabla

from sqlalchemy import Column, Integer, String, Float, Date, BigInteger, Numeric
from config import Base
from sqlalchemy import PrimaryKeyConstraint

class Emisora(Base):
    __tablename__ = 'emisora'

    id_emsiora  = Column(BigInteger, primary_key=True)
    ticker      = Column(String)
    mercado     = Column(String)
    pais        = Column(String)
    tipo        = Column(String)


class Cartera(Base):
    __tablename__ = 'cartera'

    id = Column(Integer, primary_key=True)
    ticker = Column(String, primary_key=True)
    cantidad = Column(Numeric)
    costo = Column(Numeric)
    preciomercado = Column(Numeric)
    valuacion = Column(Numeric)

    __table_args__ = (
        PrimaryKeyConstraint('id', 'ticker'),
    )
