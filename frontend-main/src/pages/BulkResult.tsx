import { useLocation, Link } from "react-router-dom";

export default function BulkResult() {
  const { state } = useLocation();
  const results = state?.results || [];
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 40,
        background: "#0f172a",
        color: "white"
      }}
    >
      <h1
        style={{
            textAlign: "center",
            fontSize: 45,
            fontWeight: 900,
            marginBottom: 40,
            padding:40,
            marginTop:50,
            background:
            "linear-gradient(90deg,#3b82f6,#8b5cf6,#06b6d4,#3b82f6)",
            backgroundSize: "300%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "gradientMove 5s linear infinite"
        }}
        >
        Bulk Comparison Result
      </h1>

      <div style={{ maxWidth: 1000, margin: "auto" }}>
        {results.length === 0 ? (
          <p>No comparison results found.</p>
        ) : (
          results.map((item: any, index: number) => (
            <div
              key={index}
              style={{
                padding: 20,
                marginBottom: 20,
                borderRadius: 14,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)"
              }}
            >
              <h3>
                {item.file1} ↔ {item.file2}
              </h3>
              <p>Similarity: {item.similarity}%</p>
              <p>Status: {item.status}</p>
            </div>
          ))
        )}
      </div>

      <div style={{ textAlign: "center", marginTop: 40 }}>
        <Link
          to="/bulk"
          style={{
            color: "#3b82f6",
            textDecoration: "none",
            fontWeight: 600
          }}
        >
          ← Back to Bulk Upload
        </Link>
      </div>
    </div>
  );
}