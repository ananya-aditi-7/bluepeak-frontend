const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getInternships() {
  try {
    const response = await fetch(`${API_BASE_URL}/internships/`, {
        cache: 'no-store' // Ensures you always get fresh data from your FastAPI backend
    });
    if (!response.ok) throw new Error("Backend offline");
    return response.json();
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
}