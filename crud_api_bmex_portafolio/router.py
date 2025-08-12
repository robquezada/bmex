from fastapi import APIRouter, HTTPException, Path, Depends
from config import SessionLocal
from sqlalchemy.orm import Session
from schemas import PortafolioSchema, RequestPortafolio, Response
import crud
from schemas import PortafolioSchema, RequestPortafolio
from schemas import Response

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
async def create(request:RequestPortafolio,db:Session=Depends(get_db)):
    crud.create_portafolio(db,request.parameter)
    return "Ok item created"
    #return Response(code="200",status="OK",message="Book Created Successfully.").dict(exclude_none=True)

@router.get('/')
async def get(db:Session=Depends(get_db)):
    _portafolio = crud.get_portafolio(db,0,100)
    #return _book
    return Response(code="200",status="OK",message="All Items retrieved",result=_portafolio).dict(exclude_none=True)

@router.get('/{id}')
async def get(id:int,db:Session=Depends(get_db)):
    _portafolio = crud.get_portafolio_by_id(db,id)
    return _portafolio
    #return Response(code="200",status="OK",message="Book retrieved",result=_book).dict(exclude_none=True)

@router.put('/update/{id}')
async def update_portafolio( request:RequestPortafolio,db:Session=Depends(get_db)):
    _portafolio = crud.update_portafolio(db,
                portafolio_id=request.parameter.id,
                ticker=request.parameter.ticker,
                cantidad=request.parameter.cantidad,
                costo=request.parameter.costo,
                preciomercado=request.parameter.preciomercado,
                valuacion=request.parameter.valuacion
                                )
    return _portafolio
    #

@router.delete('{id}')
async def delete(id:int,db:Session=Depends(get_db)):
    _portafolio = crud.remove_portafolio(db,portafolio_id=id)
    return _portafolio
