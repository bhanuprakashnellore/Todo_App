from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.core.config import settings
from app.models.base import Base


#The engine is SQLAlchemy's main interface for connecting to the database.
engine=create_engine(
    settings.database_url, #tells it where MySQL is located and which database to use.
    pool_pre_ping=True, #checks whether a pooled connection is still alive before using it
)

SessionLocal=sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)


def create_db_and_tables():
    Base.metadata.create_all(bind=engine)