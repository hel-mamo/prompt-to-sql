from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Prompt-to-SQL API")

# Configure CORS - strip whitespace from origins
allowed_origins_str = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000")
allowed_origins = [origin.strip() for origin in allowed_origins_str.split(",")]

# Add CORS middleware BEFORE defining routes
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
    max_age=3600,
)

@app.get("/health")
async def health_check():
    return {"status": "ok", "message": "Backend is running"}

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting backend server...")
    print(f"📍 Server running at http://0.0.0.0:8000")
    print(f"📋 API docs at http://localhost:8000/docs")
    print(f"✅ CORS enabled for origins: {allowed_origins}")
    uvicorn.run(app, host="0.0.0.0", port=8000)
