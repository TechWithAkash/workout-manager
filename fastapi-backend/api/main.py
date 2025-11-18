from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
from .database import client
from .routers import auth, routines, workout

# Load environment variables
load_dotenv()

app = FastAPI(
    title="Workout Management API", 
    version="1.0.0",
    description="API for managing workouts and routines with MongoDB"
)

# Get frontend URL from environment
FRONTEND_URL = os.getenv('FRONTEND_URL', 'http://localhost:3000')

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL, 'http://localhost:3000'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

# MongoDB connection events
@app.on_event("startup")
async def startup_db_client():
    """Connect to MongoDB on startup"""
    print("Connected to MongoDB")

@app.on_event("shutdown")
async def shutdown_db_client():
    """Close MongoDB connection on shutdown"""
    client.close()
    print("Disconnected from MongoDB")

# Include routers
app.include_router(auth.router)
app.include_router(routines.router)
app.include_router(workout.router)

@app.get('/')
def health_check():
    return {"status": "healthy", "message": "Workout Management API is running with MongoDB"}
