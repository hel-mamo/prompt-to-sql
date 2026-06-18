from pydantic import BaseModel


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