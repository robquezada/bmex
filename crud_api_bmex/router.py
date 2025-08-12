from fastapi import APIRouter, HTTPException, Path, Depends
from config import SessionLocal
from sqlalchemy.orm import Session
from schemas import ClienteSchema, RequestCliente, Response
import crud

router = APIRouter()

#trae la base de datos
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

#crea un elemento nuevo
#Nota: Para un metodo tipo POST se requiere RequestBook
@router.post('/create')
async def create(request:RequestCliente,db:Session=Depends(get_db)):
    crud.create_cliente(db,request.parameter)
    return "Ok item created"
    #return Response(code="200",status="OK",message="Book Created Successfully.").dict(exclude_none=True)

@router.get('/')
async def get(db:Session=Depends(get_db)):
    _cliente = crud.get_cliente(db,0,100)
    #return _book
    return Response(code="200",status="OK",message="All Items retrieved",result=_cliente).dict(exclude_none=True)

@router.get('/{id}')
async def get(id:int,db:Session=Depends(get_db)):
    _cliente = crud.get_cliente_by_id(db,id)
    return _cliente
    #return Response(code="200",status="OK",message="Book retrieved",result=_book).dict(exclude_none=True)

@router.put('/update/{id}')
async def update_cliente( request:RequestCliente,db:Session=Depends(get_db)):
    _cliente = crud.update_cliente(db,
                cliente_id=request.parameter.id,
                nombre=request.parameter.nombre,
                correo=request.parameter.correo,
                direccion=request.parameter.direccion,
                telefono=request.parameter.telefono,
                rfc=request.parameter.rfc,
                tipocuenta=request.parameter.tipocuenta,
                tipoinversionista=request.parameter.tipoinversionista,
                fechainicio=request.parameter.fechainicio,
                actividadeconomica=request.parameter.actividadeconomica,
                paisresidencia=request.parameter.paisresidencia,
                ingresopromedio=request.parameter.ingresopromedio
                )
    return _cliente
    #return Response(code="200",status="OK",message="Book update successfully",result=_book).dict(exclude_none=True)

@router.delete('{id}')
async def delete(id:int,db:Session=Depends(get_db)):
    _cliente = crud.remove_cliente(db,cliente_id=id)
    return _cliente

