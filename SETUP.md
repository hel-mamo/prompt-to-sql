# Setup Instructions

## Docker Setup

Start the full stack with one command:

```bash
docker compose up --build
```

This brings up:
- Frontend at `http://localhost:3000`
- Backend at `http://localhost:8000`
- pgAdmin at `http://localhost:5050`
- Postgres at `localhost:5432`

If you use Google login, make sure `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are set in the root `.env` file before starting the stack.

## Backend Setup

1. **Install dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Configure environment:**
   - Copy `.env` to `backend/.env` if needed
   - Update `ALLOWED_ORIGINS` if your frontend runs on a different URL

3. **Start the backend:**
   ```bash
   python main.py
   ```
   The backend will run at `http://localhost:8000`
   - Health check: `http://localhost:8000/health`
   - API docs: `http://localhost:8000/docs`

## Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Configure environment:**
   - The `.env.local` file is configured to point to `http://localhost:8000`

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The frontend will run at `http://localhost:3000`

## Troubleshooting

- **"Failed to fetch" error**: Make sure the backend is running on port 8000
- **CORS errors**: Check that `ALLOWED_ORIGINS` in `.env` includes your frontend URL
- **Connection refused**: Backend server is not running. Start it with `python main.py`
