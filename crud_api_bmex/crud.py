from sqlalchemy.orm import Session
from model import Cliente
from schemas import ClienteSchema


def get_cliente(db:Session,skip:int=0,limit:int=100):
    return db.query(Cliente).offset(skip).limit(limit).all()

def get_cliente_by_id(db:Session,cliente_id:int):
    return db.query(Cliente).filter(Cliente.id==cliente_id).first()

def create_cliente(db:Session,cliente:ClienteSchema):
    _cliente = Cliente(nombre=cliente.nombre,correo=cliente.correo,direccion=cliente.direccion,telefono=cliente.telefono, rfc=cliente.rfc, tipocuenta=cliente.tipocuenta, tipoinversionista=cliente.tipoinversionista,fechainicio=cliente.fechainicio,actividadeconomica=cliente.actividadeconomica,paisresidencia=cliente.paisresidencia,ingresopromedio=cliente.ingresopromedio)
    db.add(_cliente)
    db.commit()
    db.refresh(_cliente)
    return _cliente

def remove_cliente(db:Session,cliente_id:int):
    _cliente = get_cliente_by_id(db=db,cliente_id=cliente_id)
    db.delete(_cliente)
    db.commit()

def update_cliente(db:Session,cliente_id:int,nombre:str,correo:str,direccion:str,telefono:str, rfc:str, tipocuenta:str, tipoinversionista:str, fechainicio:str,actividadeconomica:str,paisresidencia:str,ingresopromedio:str ):
    _cliente = get_cliente_by_id(db=db,cliente_id=cliente_id)
    _cliente.nombre = nombre
    _cliente.correo = correo
    _cliente.direccion = direccion
    _cliente.telefono = telefono
    _cliente.rfc = rfc
    _cliente.tipocuenta = tipocuenta
    _cliente.tipoinversionista = tipoinversionista
    _cliente.fechainicio= fechainicio
    _cliente.actividadeconomica=actividadeconomica
    _cliente.paisresidencia=paisresidencia
    _cliente.ingresopromedio=ingresopromedio
    db.commit()
    db.refresh(_cliente)
    return _cliente 
    
def get_portafolio(db:Session,skip:int=0,limit:int=100):
    return db.query(Portafolio).offset(skip).limit(limit).all()
