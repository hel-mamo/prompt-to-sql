from services.sql_generator import generate_sql, explain_query_error
from schemas.database import DatabaseConfig, ExecuteSQLRequest, GenerateSQLRequest
from services.schema_service import extract_schema, schema_to_text
from services.connection_service import create_db_engine
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv
from sqlalchemy import text
from services.sql_validator import  validate_sql
from services.query_executor import execute_query


import uuid
from core.database import engine, QueryMindSessionLocal, initialize_querymind_db
from models.query import QueryLog
from pydantic import BaseModel
from services.openrouter import ask_llm
from contextlib import asynccontextmanager

load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 Initializing querymind_app database and tables...")
    initialize_querymind_db()
    yield

app = FastAPI(title="Prompt-to-SQL API", lifespan=lifespan)


# Configure CORS - strip whitespace from origins
allowed_origins_str = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000")
allowed_origins = [origin.strip() for origin in allowed_origins_str.split(",")]

print("Allowed origins:", allowed_origins)
# Add CORS middleware BEFORE defining routes
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
    max_age=3600,
)


@app.post("/sql/generate")
def sql_generate(
    request: GenerateSQLRequest
):

    engine = create_db_engine(
        request.database_config
    )

    sql = request.sql.strip() if request.sql else generate_sql(
        request.question,
        engine
    )

    print("Generated SQL:", sql)

    # Log query generation
    query_id = uuid.uuid4()
    db = QueryMindSessionLocal()
    try:
        log_entry = QueryLog(
            id=query_id,
            question=request.question,
            generated_sql=sql,
            database_name=request.database_config.database,
            row_count=0,
            execution_time_ms=0,
            is_saved=False
        )
        db.add(log_entry)
        db.commit()
    except Exception as e:
        print(f"Error logging generated SQL: {e}")
        db.rollback()
    finally:
        db.close()

    return {
        "id": str(query_id),
        "sql": sql
    }


@app.get("/health")
def health():

    with engine.connect() as conn:
        conn.execute(text("SELECT 1"))

    return {
        "status": "ok",
        "database": "connected"
    }

@app.post("/ai/test")
def ai_test():

    answer = ask_llm(
        "Explain SQL in one sentence."
    )

    return {
        "response": answer
    }

@app.post("/database/test")
def test_database(config: DatabaseConfig):

    try:
        engine = create_db_engine(config)

        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))

        return {
            "status": "connected"
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Database connection failed: {str(e)}"
        )

@app.post("/database/schema")
def get_schema(config: DatabaseConfig):

    engine = create_db_engine(config)

    return schema_to_text(
        extract_schema(engine)
    )

@app.post("/sql/execute")
def execute_sql(
    request: ExecuteSQLRequest
):

    try:
        engine = create_db_engine(
            request.database_config
        )

        sql = generate_sql(
            request.question,
            engine
        )

        validate_sql(sql)

        import time
        start_time = time.time()
        rows = execute_query(
            engine,
            sql
        )
        execution_time_ms = int((time.time() - start_time) * 1000)

        # Update the generated query instead of creating a duplicate history row.
        query_id = request.query_id or uuid.uuid4()
        db = QueryMindSessionLocal()
        try:
            log_entry = db.query(QueryLog).filter(QueryLog.id == query_id).first()
            if request.query_id and not log_entry:
                raise HTTPException(status_code=404, detail="Generated query not found")

            if log_entry:
                log_entry.question = request.question
                log_entry.generated_sql = sql
                log_entry.database_name = request.database_config.database
                log_entry.row_count = len(rows)
                log_entry.execution_time_ms = execution_time_ms
            else:
                db.add(QueryLog(
                    id=query_id,
                    question=request.question,
                    generated_sql=sql,
                    database_name=request.database_config.database,
                    row_count=len(rows),
                    execution_time_ms=execution_time_ms,
                    is_saved=False
                ))
            db.commit()
        except Exception as e:
            print(f"Error logging executed query: {e}")
            db.rollback()
        finally:
            db.close()

        return {
            "id": str(query_id),
            "sql": sql,
            "row_count": len(rows),
            "data": rows
        }

    except HTTPException:
        raise
    except Exception as e:
        if "sql" not in locals():
            raise HTTPException(status_code=400, detail=str(e))

        try:
            explanation = explain_query_error(request.question, sql, str(e))
        except Exception as explanation_error:
            explanation = (
                f"Query execution failed: {e}. "
                f"An explanation could not be generated: {explanation_error}"
            )
        raise HTTPException(
            status_code=400,
            detail=explanation
        )

class SaveQueryRequest(BaseModel):
    name: str = None

@app.get("/queries/history")
def get_queries_history():
    db = QueryMindSessionLocal()
    try:
        queries = db.query(QueryLog).order_by(QueryLog.created_at.desc()).all()
        return queries
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        db.close()

@app.post("/queries/{query_id}/save")
def save_query(query_id: uuid.UUID, request: SaveQueryRequest = None, name: str = None):
    db = QueryMindSessionLocal()
    try:
        query_log = db.query(QueryLog).filter(QueryLog.id == query_id).first()
        if not query_log:
            raise HTTPException(status_code=404, detail="Query not found")
        
        saved_name = name
        if request and request.name:
            saved_name = request.name
            
        query_log.is_saved = True
        if saved_name:
            query_log.saved_name = saved_name
            
        db.commit()
        db.refresh(query_log)
        return query_log
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        db.close()

@app.delete("/queries/{query_id}/save")
def unsave_query(query_id: uuid.UUID):
    db = QueryMindSessionLocal()
    try:
        query_log = db.query(QueryLog).filter(QueryLog.id == query_id).first()
        if not query_log:
            raise HTTPException(status_code=404, detail="Query not found")
        
        query_log.is_saved = False
        query_log.saved_name = None
        
        db.commit()
        db.refresh(query_log)
        return query_log
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        db.close()

@app.get("/queries/saved")
def get_saved_queries():
    db = QueryMindSessionLocal()
    try:
        queries = db.query(QueryLog).filter(QueryLog.is_saved == True).order_by(QueryLog.created_at.desc()).all()
        return queries
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        db.close()

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting backend server...")
    print(f"📍 Server running at http://0.0.0.0:8000")
    print(f"📋 API docs at http://localhost:8000/docs")
    print(f"✅ CORS enabled for origins: {allowed_origins}")
    uvicorn.run(app, host="0.0.0.0", port=8000)
