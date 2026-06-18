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