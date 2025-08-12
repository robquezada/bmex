from fastapi import APIRouter, HTTPException, Path, Depends
from config import SessionLocal
from sqlalchemy.orm import Session
from schemas import CarteraSchema, CarteraCreate, CarteraUpdate, RequestCartera, Response
import crud

router = APIRouter()

# Database dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Create a new cartera entry
@router.post('/create')
async def create_cartera(cartera: CarteraCreate, db: Session = Depends(get_db)):
    # Check if the composite key already exists
    existing = crud.get_cartera_by_composite_key(db, cartera.id, cartera.ticker)
    if existing:
        raise HTTPException(status_code=400, detail="Cartera entry with this ID and ticker already exists")
    
    _cartera = crud.create_cartera(db, cartera)
    return Response(code="200", status="OK", message="Cartera created successfully", result=_cartera).dict(exclude_none=True)

# Get all cartera entries
@router.get('/')
async def get_all_cartera(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    _cartera = crud.get_cartera(db, skip, limit)
    return Response(code="200", status="OK", message="All cartera entries retrieved", result=_cartera).dict(exclude_none=True)

# Get all cartera entries by ID (must come before /{cartera_id}/{ticker})
@router.get('/by-id/{cartera_id}')
async def get_cartera_by_id(cartera_id: int, db: Session = Depends(get_db)):
    _cartera = crud.get_cartera_by_id(db, cartera_id)
    return Response(code="200", status="OK", message="Cartera entries by ID retrieved", result=_cartera).dict(exclude_none=True)

# Get all cartera entries by ticker (must come before /{cartera_id}/{ticker})
@router.get('/by-ticker/{ticker}')
async def get_cartera_by_ticker(ticker: str, db: Session = Depends(get_db)):
    _cartera = crud.get_cartera_by_ticker(db, ticker)
    return Response(code="200", status="OK", message="Cartera entries by ticker retrieved", result=_cartera).dict(exclude_none=True)

# Get cartera by composite key (id + ticker) - must come after specific routes
@router.get('/{cartera_id}/{ticker}')
async def get_cartera_by_key(cartera_id: int, ticker: str, db: Session = Depends(get_db)):
    _cartera = crud.get_cartera_by_composite_key(db, cartera_id, ticker)
    if not _cartera:
        raise HTTPException(status_code=404, detail="Cartera entry not found")
    return Response(code="200", status="OK", message="Cartera entry retrieved", result=_cartera).dict(exclude_none=True)

# Update cartera entry by composite key
@router.put('/update/{cartera_id}/{ticker}')
async def update_cartera(cartera_id: int, ticker: str, cartera_update: CarteraUpdate, db: Session = Depends(get_db)):
    _cartera = crud.update_cartera(db, cartera_id, ticker, cartera_update)
    if not _cartera:
        raise HTTPException(status_code=404, detail="Cartera entry not found")
    return Response(code="200", status="OK", message="Cartera updated successfully", result=_cartera).dict(exclude_none=True)

# Delete cartera entry by composite key
@router.delete('/{cartera_id}/{ticker}')
async def delete_cartera(cartera_id: int, ticker: str, db: Session = Depends(get_db)):
    _cartera = crud.remove_cartera(db, cartera_id, ticker)
    if not _cartera:
        raise HTTPException(status_code=404, detail="Cartera entry not found")
    return Response(code="200", status="OK", message="Cartera deleted successfully", result=_cartera).dict(exclude_none=True)
