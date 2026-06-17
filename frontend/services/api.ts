const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function healthCheck() {
  try {
    const url = `${API_BASE_URL}/health`;
    const res = await fetch(url);
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    return res.json();
  } catch (error) {
    console.error("Health check failed:", error);
    return { status: "error", message: "Backend not accessible" };
  }
}