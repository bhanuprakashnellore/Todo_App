#Imports the FastAPI class
from fastapi import FastAPI

from app.core.config import settings
from app.api.v1.api import api_router
from app.db.database import create_db_and_tables

#Create the database tables
create_db_and_tables()

#Creates the application
app= FastAPI(title=settings.app_name )

#Include the API router
app.include_router(api_router, prefix="/api/v1")

#decorator
@app.get("/")
#when we hit request to / it will call def read_root():
def read_root():
    return{
        "message":"Welcome to my Todo Application",
         "environment": settings.app_env
    }
