#Imports the FastAPI class
from fastapi import FastAPI

#Creates the application
app= FastAPI()

#decorator
@app.get("/")
#when we hit request to / it will call def read_root():
def read_root():
    return{"message":"Welcome to my Todo Application"} 