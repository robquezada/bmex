from sqlalchemy.orm import Session
from model import Emisora, Cartera
from schemas import EmisoraSchema, CarteraSchema, CarteraCreate, CarteraUpdate


def get_emisora(db:Session,skip:int=0,limit:int=100):
    return db.query(Emisora).offset(skip).limit(limit).all()

def get_emisora_by_id(db:Session,emisora_id:int):
    return db.query(Emisora).filter(Emisora.id_emsiora==emisora_id).first()

def create_emisora(db:Session,emisora:EmisoraSchema):
    _emisora = Emisora(id_emsiora=emisora.id_emsiora,ticker=emisora.ticker,mercado=emisora.mercado,pais=emisora.pais,tipo=emisora.tipo)
    db.add(_emisora)
    db.commit()
    db.refresh(_emisora)
    return _emisora

def remove_emisora(db:Session,emisora_id:int):
    _emisora = get_emisora_by_id(db=db,emisora_id=emisora_id)
    db.delete(_emisora)
    db.commit()

def update_emisora(db:Session,emisora_id:int,ticker:str,mercado:str,pais:str,tipo:str):
    _emisora = get_emisora_by_id(db=db,emisora_id=emisora_id)
    _emisora.id_emsiora = emisora_id
    _emisora.ticker = ticker
    _emisora.mercado = mercado
    _emisora.pais = pais
    _emisora.tipo = tipo
    db.commit()
    db.refresh(_emisora)
    return _emisora 


# CRUD operations for Cartera with composite primary key
def get_cartera(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Cartera).offset(skip).limit(limit).all()

def get_cartera_by_composite_key(db: Session, cartera_id: int, ticker: str):
    return db.query(Cartera).filter(Cartera.id == cartera_id, Cartera.ticker == ticker).first()

def create_cartera(db: Session, cartera: CarteraCreate):
    _cartera = Cartera(
        id=cartera.id,
        ticker=cartera.ticker,
        cantidad=cartera.cantidad,
        costo=cartera.costo,
        preciomercado=cartera.preciomercado,
        valuacion=cartera.valuacion
    )
    db.add(_cartera)
    db.commit()
    db.refresh(_cartera)
    return _cartera

def update_cartera(db: Session, cartera_id: int, ticker: str, cartera_update: CarteraUpdate):
    _cartera = get_cartera_by_composite_key(db=db, cartera_id=cartera_id, ticker=ticker)
    if _cartera:
        if cartera_update.cantidad is not None:
            _cartera.cantidad = cartera_update.cantidad
        if cartera_update.costo is not None:
            _cartera.costo = cartera_update.costo
        if cartera_update.preciomercado is not None:
            _cartera.preciomercado = cartera_update.preciomercado
        if cartera_update.valuacion is not None:
            _cartera.valuacion = cartera_update.valuacion
        db.commit()
        db.refresh(_cartera)
    return _cartera

def remove_cartera(db: Session, cartera_id: int, ticker: str):
    _cartera = get_cartera_by_composite_key(db=db, cartera_id=cartera_id, ticker=ticker)
    if _cartera:
        db.delete(_cartera)
        db.commit()
    return _cartera

def get_cartera_by_id(db: Session, cartera_id: int):
    """Get all cartera entries for a specific id"""
    return db.query(Cartera).filter(Cartera.id == cartera_id).all()

def get_cartera_by_ticker(db: Session, ticker: str):
    """Get all cartera entries for a specific ticker"""
    return db.query(Cartera).filter(Cartera.ticker == ticker).all()
