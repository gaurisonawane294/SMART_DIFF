import { useState } from "react";
import {
  Upload,
  FileText,
  Loader2,
  CheckCircle
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

/* ---------------- URL BOX ---------------- */

interface UrlBoxProps {
  title: string;
  url: string;
  setUrl: (url: string) => void;
}

function UrlBox({ title, url, setUrl }: UrlBoxProps) {
  const [progress, setProgress] = useState(0);
  const [preview, setPreview] = useState<string | null>(null);

  const isValidURL = (value: string) => {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  };

  const handleURL = (value: string) => {
    if (!isValidURL(value)) {
      alert("Invalid URL");
      return;
    }

    setUrl(value);

    let val = 0;
    setProgress(0);

    const interval = setInterval(() => {
      val += 10;
      setProgress(val);

      if (val >= 100) clearInterval(interval);
    }, 80);

    if (value.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
      setPreview(value);
    } else {
      setPreview(null);
    }
  };

  return (
    <div
      style={{
        flex: 1,
        height: 320,
        borderRadius: 20,
        border: "2px solid rgba(255,255,255,0.2)",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(20px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        padding: 20
      }}
    >
      {url ? (
        <>
          {preview ? (
            <img
              src={preview}
              style={{
                width: 90,
                height: 90,
                objectFit: "cover",
                borderRadius: 10
              }}
            />
          ) : (
            <FileText size={50} color="#3b82f6" />
          )}

          <p style={{ color: "#fff", marginTop: 10 }}>
            {url.length > 45 ? url.slice(0, 45) + "..." : url}
          </p>

          {progress > 0 && (
            <div
              style={{
                width: "70%",
                height: 6,
                borderRadius: 10,
                background: "rgba(255,255,255,0.2)",
                marginTop: 10
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  borderRadius: 10,
                  background: "linear-gradient(90deg,#3b82f6,#8b5cf6)"
                }}
              />
            </div>
          )}
        </>
      ) : (
        <>
          <Upload size={55} color="#3b82f6" />
          <h3 style={{ color: "#fff", marginTop: 10 }}>{title}</h3>

          <input
            type="text"
            placeholder="Paste URL here..."
            onBlur={(e) => handleURL(e.target.value)}
            style={{
              marginTop: 12,
              padding: 10,
              borderRadius: 8,
              border: "none",
              width: "85%",
              outline: "none"
            }}
          />
        </>
      )}
    </div>
  );
}

/* ---------------- MAIN COMPONENT ---------------- */

export default function UrlUpload() {
  const { type } = useParams();
  const navigate = useNavigate();

  const [url1, setUrl1] = useState("");
  const [url2, setUrl2] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const compare = async () => {
    if (!url1 || !url2) {
      alert("Please enter both URLs");
      return;
    }

    setLoading(true);
    setSuccess(false);

    try {
      const response = await fetch("http://localhost:5000/compare-links", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          url1,
          url2
        })
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(true);

        navigate("/comparison", {
          state: {
            result: data.result
          }
        });
      } else {
        alert(data.error || "Comparison failed");
      }
    } catch (error) {
      alert("Link comparison failed");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 40,
        background:
          "linear-gradient(-45deg,#0f172a,#1e293b,#020617,#1e1b4b)",
        backgroundSize: "400% 400%",
        animation: "bg 10s ease infinite"
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: 42,
          fontWeight: 900,
          marginBottom: 50,
          marginTop: 40,
          background:
            "linear-gradient(90deg,#3b82f6,#8b5cf6,#06b6d4)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}
      >
        {type?.toUpperCase()} URL Comparison
      </h1>

      <div
        style={{
          display: "flex",
          gap: 50,
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: 900,
          margin: "auto"
        }}
      >
        <UrlBox title="URL 1" url={url1} setUrl={setUrl1} />
        <UrlBox title="URL 2" url={url2} setUrl={setUrl2} />
      </div>

      {url1 && url2 && (
        <div style={{ textAlign: "center", marginTop: 60 }}>
          <button
            onClick={compare}
            disabled={loading}
            style={{
              padding: "14px 50px",
              borderRadius: 40,
              border: "none",
              fontSize: 18,
              fontWeight: 700,
              background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
              color: "#fff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 10,
              margin: "auto"
            }}
          >
            {loading && <Loader2 size={18} />}
            {loading ? "Comparing..." : "Compare"}
          </button>

          {success && (
            <div
              style={{
                marginTop: 20,
                color: "#22c55e",
                fontSize: 18,
                display: "flex",
                justifyContent: "center",
                gap: 8
              }}
            >
              <CheckCircle /> Done
            </div>
          )}
        </div>
      )}
    </div>
  );
}