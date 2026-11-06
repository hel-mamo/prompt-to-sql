from pydantic import BaseModel
from typing import Optional
import uuid


class DatabaseConfig(BaseModel):
    database_type: str = "postgresql"
    host: str
    port: int
    database: str
    username: str
    password: str

class GenerateSQLRequest(BaseModel):
    question: str
    database_config: DatabaseConfig


class ExecuteSQLRequest(BaseModel):
    question: str
    database_config: DatabaseConfig
    query_id: Optional[uuid.UUID] = None
    sql: Optional[str] = None
