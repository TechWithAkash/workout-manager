# This file contains all the dependency related to our database

from typing import Annotated
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from passlib.context import CryptContext
from jose import jwt, JWTError
from dotenv import load_dotenv
import os
from .database import database, users_collection

load_dotenv()

SECRET_KEY = os.getenv('AUTH_SECRET')
ALGORITHM = os.getenv('AUTH_ALGORITHM')

# Get database dependency (for MongoDB we don't need a session, just return the database)
async def get_database():
    return database

db_dependency = Annotated[type(database), Depends(get_database)]

bcrypt_context = CryptContext(schemes=['bcrypt'], deprecated='auto')

oauth2_bearer = OAuth2PasswordBearer(tokenUrl='auth/token')
oauth2_bearer_dependency = Annotated[str, Depends(oauth2_bearer)]


async def get_current_user(token: oauth2_bearer_dependency):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get('sub')
        user_id: str = payload.get('id')  # Changed from int to str for MongoDB ObjectId
        if username is None or user_id is None:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Could not validate user")
        return {'username': username, 'id': user_id}
    except JWTError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Could not validate user")
    

user_dependency = Annotated[dict, Depends(get_current_user)]
