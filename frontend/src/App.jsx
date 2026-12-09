import { useState } from "react";

export default function App() {
  const [message, setMessage] = useState("");
  const API_URL =
    import.meta.env.VITE_API_URL ||
    "http://localhost:4000";

  async function getMessage() {
    try {
      const response = await fetch(
        `${API_URL}/api/message`
      );

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = await response.json();
      setMessage(data.message);
    } catch {
      setMessage("Backend unavailable");
    }
  }

  return (
    <main>
      <h1>CI/CD Fullstack Lab</h1>
      <button onClick={getMessage}>
        Contact Backend
      </button>
      <p>{message}</p>
    </main>
  );
}