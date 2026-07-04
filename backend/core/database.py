# Database configuration and setup
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from sqlalchemy.engine import make_url
from dotenv import load_dotenv
import os

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Configure connection to querymind_app database
db_url = make_url(DATABASE_URL)
querymind_url = db_url.set(database="querymind_app")

querymind_engine = create_engine(querymind_url)

QueryMindSessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=querymind_engine
)

def initialize_querymind_db():
    # 1. Connect to base 'postgres' database to create querymind_app if it does not exist
    url = make_url(DATABASE_URL)
    base_url = url.set(database="postgres")
    base_engine = create_engine(base_url)
    
    with base_engine.connect() as conn:
        result = conn.execute(text("SELECT 1 FROM pg_database WHERE datname='querymind_app'"))
        exists = result.scalar() is not None
        if not exists:
            autocommit_engine = create_engine(base_url, isolation_level="AUTOCOMMIT")
            with autocommit_engine.connect() as create_conn:
                create_conn.execute(text("CREATE DATABASE querymind_app"))
            print("🚀 Created querymind_app database.")
        else:
            print("✅ querymind_app database already exists.")
            
    # 2. Create tables inside querymind_app database
    from models.query import Base
    Base.metadata.create_all(bind=querymind_engine)
    print("✅ querymind_app database tables initialized.")
