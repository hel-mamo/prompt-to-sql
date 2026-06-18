from services.sql_generator import generate_sql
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


from core.database import engine
from services.openrouter import ask_llm

load_dotenv()

app = FastAPI(title="Prompt-to-SQL API")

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

    sql = generate_sql(
        request.question,
        engine
    )

    print("Generated SQL:", sql)

    return {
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

        rows = execute_query(
            engine,
            sql
        )

        return {
            "sql": sql,
            "row_count": len(rows),
            "data": rows
        }

    except Exception as e:

        raise HTTPException(
            status_code=400,
            detail=str(e)
        )

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting backend server...")
    print(f"📍 Server running at http://0.0.0.0:8000")
    print(f"📋 API docs at http://localhost:8000/docs")
    print(f"✅ CORS enabled for origins: {allowed_origins}")
    uvicorn.run(app, host="0.0.0.0", port=8000)
