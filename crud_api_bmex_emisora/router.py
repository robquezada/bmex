from fastapi import APIRouter, HTTPException, Path, Depends
from config import SessionLocal
from sqlalchemy.orm import Session
from schemas import EmisoraSchema, RequestEmisora, Response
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
#Nota: Para un metodo tipo POST se requiere RequestEmisora
@router.post('/create')
async def create(request:RequestEmisora,db:Session=Depends(get_db)):
    crud.create_emisora(db,request.parameter)
    return "Ok item created"
    #return Response(code="200",status="OK",message="Emisora Created Successfully.").dict(exclude_none=True)

@router.get('/')
async def get(db:Session=Depends(get_db)):
    _emisora = crud.get_emisora(db,0,100)
    return Response(code="200",status="OK",message="All Items retrieved",result=_emisora).dict(exclude_none=True)

@router.get('/{id}')
async def get(id:int,db:Session=Depends(get_db)):
    _emisora = crud.get_emisora_by_id(db,id)
    return _emisora
    #return Response(code="200",status="OK",message="Emisora retrieved",result=_emisora).dict(exclude_none=True)

@router.put('/update/{id}')
async def update_emisora( request:RequestEmisora,db:Session=Depends(get_db)):
    _emisora = crud.update_emisora(db,
                emisora_id=request.parameter.id_emsiora,
                ticker=request.parameter.ticker,
                mercado=request.parameter.mercado,
                pais=request.parameter.pais,
                tipo=request.parameter.tipo
                                )
    return _emisora
    #

@router.delete('/{id}')
async def delete(id:int,db:Session=Depends(get_db)):
    _emisora = crud.remove_emisora(db,emisora_id=id)
    return _emisora
