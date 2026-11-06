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

export async function testDatabaseConnection(config: object) {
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
  dbConfig: object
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
  dbConfig: object,
  queryId?: string | null,
  sql?: string
) {
  const res = await fetch(`${API_BASE_URL}/sql/execute`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      question,
      database_config: dbConfig,
      query_id: queryId,
      sql,
    }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Query execution failed");
  }

  return await res.json();
}

export async function fetchQueryHistory() {
  const res = await fetch(`${API_BASE_URL}/queries/history`);
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Failed to fetch query history");
  }
  return await res.json();
}

export async function fetchSavedQueries() {
  const res = await fetch(`${API_BASE_URL}/queries/saved`);
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Failed to fetch saved queries");
  }
  return await res.json();
}

export async function saveQuery(id: string, name: string) {
  const res = await fetch(`${API_BASE_URL}/queries/${id}/save`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Failed to save query");
  }
  return await res.json();
}

export async function unsaveQuery(id: string) {
  const res = await fetch(`${API_BASE_URL}/queries/${id}/save`, {
    method: "DELETE",
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Failed to unsave query");
  }
  return await res.json();
}