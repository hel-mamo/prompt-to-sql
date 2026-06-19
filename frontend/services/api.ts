const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8000";

export async function healthCheck() {
  const url = `${API_BASE_URL}/health`;

  console.log("Fetching:", url);

  try {
    const res = await fetch(url);

    console.log("Response:", res);

    return await res.json();
  } catch (error) {
    console.error("Health check failed:", error);
    throw error;
  }
}

export async function testDatabaseConnection(config: Record<string, unknown>) {
  const res = await fetch(`${API_BASE_URL}/database/test`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(config),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Connection test failed");
  }

  return await res.json();
}

export async function generateSQL(
  question: string,
  dbConfig: Record<string, unknown>
) {
  const res = await fetch(`${API_BASE_URL}/sql/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      question,
      database_config: dbConfig,
    }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "SQL generation failed");
  }

  return await res.json();
}

export async function executeSQLQuery(
  question: string,
  dbConfig: Record<string, unknown>
) {
  const res = await fetch(`${API_BASE_URL}/sql/execute`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      question,
      database_config: dbConfig,
    }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Query execution failed");
  }

  return await res.json();
}