from fastapi import FastAPI;
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

### Configuración de CORS, si el frontend está en otro dominio o puerto se cambia aquí
origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get('/')
async def read_root():
    return {
        "message": "Ruta base" 
    }

@app.get('/api/chart-data')
async def chart_data():
    return [
        {
            "day": "Lunes",
            "value": 2
        },
        {
            "day": "Martes",
            "value": 4
        },
        {
            "day": "Miercoles",
            "value": 7
        },
        {
            "day": "Jueves",
            "value": 10
        },
        {
            "day": "Viernes",
            "value": 21
        },
        {
            "day": "Sábado",
            "value": 23
        },
        {
            "day": "Domingo",
            "value": 18
        }
    ]