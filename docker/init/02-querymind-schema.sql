CREATE TABLE IF NOT EXISTS queries (
    id UUID PRIMARY KEY,
    question TEXT NOT NULL,
    generated_sql TEXT NOT NULL,
    database_name VARCHAR(255),
    row_count INTEGER DEFAULT 0,
    execution_time_ms INTEGER DEFAULT 0,
    is_saved BOOLEAN DEFAULT FALSE,
    saved_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW()
);