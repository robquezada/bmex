from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import model
from config import engine
import router
import cartera_router
from fastapi.middleware.cors import CORSMiddleware

#importar engine con la definición de la base de datso y de model toma las definciones de las tablas
model.Base.metadata.create_all(bind=engine)

app = FastAPI()

origins = [
    "http://localhost",
    "http://localhost:8000",
    "http://localhost:5173",
    "http://localhost:5174",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router.router, prefix="/emisora", tags=["emisora"])
app.include_router(cartera_router.router, prefix="/cartera", tags=["cartera"])

@app.get("/")
async def root():
    return {"message": "Hello World  CRUD API emisora"}