import uuid
from sqlalchemy import Column, String, Integer, Boolean, DateTime, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class QueryLog(Base):
    __tablename__ = "queries"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    question = Column(Text, nullable=False)
    generated_sql = Column(Text, nullable=False)
    database_name = Column(String(255), nullable=True)
    row_count = Column(Integer, default=0)
    execution_time_ms = Column(Integer, default=0)
    is_saved = Column(Boolean, default=False)
    saved_name = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
