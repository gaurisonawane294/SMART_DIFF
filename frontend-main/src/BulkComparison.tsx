// import { useState } from "react";

// export default function BulkComparison() {
//   const [files, setFiles] = useState<File[]>([]);
//   const [results, setResults] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);

//   const handleFolderUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (!e.target.files) return;
//     setFiles(Array.from(e.target.files));
//   };

//   const uploadFolder = async () => {
//     if (files.length === 0) return;

//     setLoading(true);

//     const formData = new FormData();

//     files.forEach((file) => {
//       formData.append("files", file);
//     });

//     const response = await fetch("http://localhost:5000/bulk-compare", {
//       method: "POST",
//       body: formData
//     });

//     const data = await response.json();
//     setResults(data.results || []);
//     setLoading(false);
//   };

//   return (
//     <div style={{ padding: 40 }}>
//       <h1>Bulk Assignment Comparison</h1>

//       <input
//         type="file"
//         multiple
//         {...({ webkitdirectory: "true" } as any)}
//         onChange={handleFolderUpload}
//       />

//       <button onClick={uploadFolder} style={{ marginLeft: 20 }}>
//         {loading ? "Comparing..." : "Compare Folder"}
//       </button>

//       <div style={{ marginTop: 30 }}>
//         {results.map((item, index) => (
//           <div
//             key={index}
//             style={{
//               border: "1px solid #ccc",
//               padding: 15,
//               marginBottom: 10,
//               borderRadius: 10
//             }}
//           >
//             <h4>
//               {item.file1} ↔ {item.file2}
//             </h4>
//             <p>Similarity: {item.similarity}%</p>
//             <p>Status: {item.status}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import { useRef, useState } from "react";
import {
  Upload,
  FolderOpen,
  Loader2,
  CheckCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface FolderBoxProps {
  title: string;
  files: File[];
  setFiles: (files: File[]) => void;
}

function FolderBox({ title, files, setFiles }: FolderBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const openPicker = () => inputRef.current?.click();

  const handleFolder = (fileList: FileList | null) => {
    if (!fileList) return;

    const allFiles = Array.from(fileList);
    setFiles(allFiles);

    let val = 0;
    setProgress(0);

    const interval = setInterval(() => {
      val += 10;
      setProgress(val);
      if (val >= 100) clearInterval(interval);
    }, 80);
  };

  return (
    <div
      onClick={openPicker}
      style={{
        flex: 1,
        height: 320,
        borderRadius: 20,
        cursor: "pointer",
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
      {files.length > 0 ? (
        <>
          <FolderOpen size={55} color="#3b82f6" />
          <p style={{ color: "#fff", marginTop: 12 }}>
            {files.length} files uploaded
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
          <p style={{ color: "#94a3b8" }}>
            Click to upload complete folder
          </p>
        </>
      )}

      <input
        ref={inputRef}
        type="file"
        multiple
        // @ts-ignore
        webkitdirectory="true"
        hidden
        onChange={(e) => handleFolder(e.target.files)}
      />
    </div>
  );
}

export default function BulkComparison() {
  const navigate = useNavigate();

  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const compareFolders = async () => {
    if (!files.length) {
        alert("Please upload a folder");
        return;
    }

    setLoading(true);
    setProgress(0);

    const formData = new FormData();
    files.forEach((file) => {
        formData.append("files", file);
    });

    let current = 0;

    const progressInterval = setInterval(() => {
        current += 5;
        if (current <= 95) {
        setProgress(current);
        }
    }, 500);

    try {
        const res = await fetch("http://127.0.0.1:5000/bulk-compare", {
        method: "POST",
        body: formData
        });

        const data = await res.json();

        clearInterval(progressInterval);
        setProgress(100);

        setTimeout(() => {
        navigate("/bulk-result", {
            state: { 
              results: data.results 
            }
        });
        }, 500);
    } catch (err) {
        console.error(err);
        alert("Bulk comparison failed");
        clearInterval(progressInterval);
    } finally {
        setLoading(false);
    }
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
        Bulk Assignment Folder Comparison
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          maxWidth: 700,
          margin: "auto"
        }}
      >
        <FolderBox
          title="Upload Folder"
          files={files}
          setFiles={setFiles}
        />
      </div>

      {files.length > 0 && (
        <div style={{ textAlign: "center", marginTop: 60 }}>
          <button
            onClick={compareFolders}
            disabled={loading}
            style={{
              padding: "14px 50px",
              borderRadius: 40,
              border: "none",
              fontSize: 18,
              fontWeight: 700,
              background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
              color: "#fff",
              cursor: "pointer"
            }}
          >
            {loading ? "Comparing Folder..." : "Compare Folder"}
            {loading && (
                <div
                    style={{
                    width: "60%",
                    margin: "20px auto",
                    textAlign: "center"
                    }}
                >
                    <p style={{ color: "white", marginBottom: 10 }}>
                    Comparing assignments... {progress}%
                    </p>

                    <div
                    style={{
                        width: "100%",
                        height: 10,
                        background: "rgba(255,255,255,0.2)",
                        borderRadius: 10
                    }}
                    >
                    <div
                        style={{
                        width: `${progress}%`,
                        height: "100%",
                        borderRadius: 10,
                        background: "linear-gradient(90deg,#3b82f6,#8b5cf6)",
                        transition: "0.5s"
                        }}
                    />
                    </div>
                </div>
            )}
          </button>
        </div>
      )}
    </div>
  );
}