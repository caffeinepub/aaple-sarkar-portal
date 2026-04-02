import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    // Redirect to the static government portal login page
    window.location.replace("/login.html");
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#00529B",
        color: "white",
        fontFamily: "Segoe UI, Arial, sans-serif",
        fontSize: "1.1rem",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🏛️</div>
        <div>Loading Aaple Sarkar Portal...</div>
      </div>
    </div>
  );
}
