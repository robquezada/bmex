from sqlalchemy.orm import Session
from model import Portafolio
from schemas import PortafolioSchema
from model import Portafolio
from schemas import PortafolioSchema


def get_portafolio(db:Session,skip:int=0,limit:int=100):
    return db.query(Portafolio).offset(skip).limit(limit).all()

def get_portafolio_by_id(db:Session,portafolio_id:int):
    return db.query(Portafolio).filter(Portafolio.id==portafolio_id).first()

def create_portafolio(db:Session,portafolio:PortafolioSchema):
    _portafolio = Portafolio(id=portafolio.id,ticker=portafolio.ticker,cantidad=portafolio.cantidad,costo=portafolio.costo,preciomercado=portafolio.preciomercado, valuacion=portafolio.valuacion)
    db.add(_portafolio)
    db.commit()
    db.refresh(_portafolio)
    return _portafolio

def remove_portafolio(db:Session,portafolio_id:int):
    _portafolio = get_portafolio_by_id(db=db,portafolio_id=portafolio_id)
    db.delete(_portafolio)
    db.commit()

def update_portafolio(db:Session,portafolio_id:int,ticker:str,cantidad:int,costo:float,preciomercado:float, valuacion:float ):
    _portafolio = get_portafolio_by_id(db=db,portafolio_id=portafolio_id)
    _portafolio.id  = portafolio_id
    _portafolio.ticker  = ticker
    _portafolio.cantidad = cantidad
    _portafolio.costo = costo
    _portafolio.preciomercado = preciomercado
    _portafolio.valuacion = valuacion
    db.commit()
    db.refresh(_portafolio)
    return _portafolio 
    
