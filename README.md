# Desafío AESTA

**Resumen:** Proyecto con backend en FastAPI y frontend en React + Vite. Este README explica cómo instalar, ejecutar y verificar la aplicación en tu máquina local.

**Postulante:** Pedro Mérida Álvarez

---

## Requisitos

- **Python** 3.9+ (recomendado)
- **Node.js** 18+ y **npm**

## Instalación y ejecución (Desarrollo)

### Backend

1. Crear y activar un entorno virtual (opcional pero recomendado):

python -m venv prueba

# Activar en Windows

1. Activar el entorno virtual:

.\prueba\Scripts\activate

2. Instalar dependencias:

pip install -r backend/requirements.txt

3. Ejecutar el servidor de desarrollo (FastAPI / Uvicorn):

uvicorn backend.main:app --reload

**Nota:** La API debería estar disponible en `http://localhost:8000`. La documentación automática de FastAPI se encuentra en `http://localhost:8000/docs`. Si la API está en otro dominio o puerto, modificar el archivo `frontend/src/api.js` para que el frontend pueda conectarse a la API.

### Frontend

1. Entrar a la carpeta del frontend e instalar dependencias:

cd frontend
npm install

2. Iniciar el servidor de desarrollo:

npm run dev

- El frontend por defecto corre en `http://localhost:5173`.
- El backend en este proyecto permite CORS desde `http://localhost:5173` (ver `backend/main.py`). Si se usa otro puerto, actualizar la lista `origins` en `backend/main.py`.

## Endpoints útiles

- Frontend: http://localhost:5173
- Backend base: http://localhost:8000
- Documentación API (Swagger): http://localhost:8000/docs
- Ejemplo de endpoint: GET http://localhost:8000/api/chart-data (devuelve datos de ejemplo para el gráfico de líneas)
