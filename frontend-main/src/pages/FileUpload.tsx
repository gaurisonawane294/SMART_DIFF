import { useRef, useState } from "react";
import {
  Upload,
  FileText,
  Image,
  FileSpreadsheet,
  File,
  Loader2,
  CheckCircle
} from "lucide-react";
import { useNavigate , useParams } from "react-router-dom";
// new changes 7/4
// import { useNavigate, useParams } from "react-router-dom";
// new changes 7/4 end

/* ---------------- UPLOAD BOX ---------------- */

interface UploadBoxProps {
  title: string;
  file: File | null;
  setFile: (file: File | null) => void;
  accept: string;
}

function UploadBox({ title, file, setFile, accept }: UploadBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [preview, setPreview] = useState<string | null>(null);

  const openPicker = () => inputRef.current?.click();

  const isValidFile = (file: File) => {
    if (accept === "*") return true;

    const acceptedTypes = accept.split(",");
    return acceptedTypes.some((type) => {
      type = type.trim();
      if (type === "image/*") return file.type.startsWith("image/");
      if (type.startsWith(".")) return file.name.toLowerCase().endsWith(type);
      return false;
    });
  };

  /* Fake upload progress animation */
  const simulateUpload = (file: File) => {
    setProgress(0);

    let value = 0;
    const interval = setInterval(() => {
      value += 10;
      setProgress(value);
      if (value >= 100) clearInterval(interval);
    }, 80);

    /* image preview */
    if (file.type.startsWith("image/")) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }

    setFile(file);
  };

  const handleFile = (f: File) => {
    if (!isValidFile(f)) {
      alert("❌ Wrong file type selected");
      return;
    }
    simulateUpload(f);
  };

  const getIcon = (type: string) => {
    if (type.includes("pdf")) return <FileText size={50} />;
    if (type.includes("image")) return <Image size={50} />;
    if (type.includes("sheet") || type.includes("excel"))
      return <FileSpreadsheet size={50} />;
    return <File size={50} />;
  };

  return (
    <div
      onClick={openPicker}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
      }}
      style={{
        flex: 1,
        height: 340,
        borderRadius: 24,
        cursor: "pointer",
        border: `2px solid ${
          dragging ? "#3b82f6" : "rgba(255,255,255,0.2)"
        }`,
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(20px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        transition: "0.3s",
        transform: dragging ? "scale(1.05)" : "scale(1)",
        boxShadow: dragging
          ? "0 0 40px rgba(59,130,246,0.6)"
          : "0 10px 30px rgba(0,0,0,0.4)"
      }}
    >
      {file ? (
        <>
          {preview ? (
            <img
              src={preview}
              style={{
                width: 90,
                height: 90,
                objectFit: "cover",
                borderRadius: 12
              }}
            />
          ) : (
            <div style={{ color: "#3b82f6" }}>{getIcon(file.type)}</div>
          )}

          <p style={{ color: "#fff", marginTop: 10 }}>{file.name}</p>

          {/* Progress Bar */}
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
                  background: "linear-gradient(90deg,#3b82f6,#8b5cf6)",
                  transition: "0.2s"
                }}
              />
            </div>
          )}
        </>
      ) : (
        <>
          <Upload size={60} color="#3b82f6" /> 
          <h3 style={{ color: "#fff", marginTop: 12 }}>{title}</h3>
          <p style={{ color: "#94a3b8" }}>Click or Drag file here</p>
        </>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        onChange={(e) => e.target.files && handleFile(e.target.files[0])}
      />
    </div>
  );
}

/* ---------------- MAIN PAGE ---------------- */

export default function FileUpload() {
  const { type } = useParams();
  const navigate = useNavigate();   

  const [file1, setFile1] = useState<File | null>(null);
  const [file2, setFile2] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const getAcceptedType = () => {
    switch (type) {
      case "pdf":
        return ".pdf";
      case "excel":
        return ".xls,.xlsx";
      case "image":
        return "image/*";
      case "text":
        return ".txt";
      case "code":   
        return ".js,.ts,.py,.java,.cpp,.c,.html,.css";
      default:
        return "*";
    }
  };

  /* Compare simulation */ // new chande 7/4
  // const compareFiles = async () => {
  //   if (!file1 || !file2) return;

  //   setLoading(true);
  //   setSuccess(false);

  //   setTimeout(() => {
  //     setLoading(false);
  //     setSuccess(true);
  //   }, 2000);
  // };
  //new change start 7/4
  // const compareFiles = async () => {
  //   if (!file1 || !file2) {
  //     alert("Please upload both files");
  //     return;
  //   }

  //   setLoading(true);
  //   setSuccess(false);

  //   const formData = new FormData();
  //   formData.append("file1", file1);
  //   formData.append("file2", file2);

  //   try {
  //     const response = await fetch("http://localhost:5000/compare", {
  //       method: "POST",
  //       body: formData
  //     });

  //     const data = await response.json();

  //     setLoading(false);
  //     setSuccess(true);

  //     setTimeout(() => {
  //       navigate("/comparison", {
  //         state: data
  //       });
  //     }, 1000);
  //   } catch (error) {
  //     console.error(error);
  //     setLoading(false);
  //     alert("Comparison failed");
  //   }
  // };
  const compareFiles = async () => {
    if (!file1 || !file2) {
      alert("Please upload both files");
      return;
    }

    setLoading(true);
    setSuccess(false);

    const formData = new FormData();
    formData.append("file1", file1);
    formData.append("file2", file2);

    try {
      let endpoint = "http://localhost:5000/compare";

      // ✅ switch endpoint for code
      if (type === "code") {
        endpoint = "http://localhost:5000/compare-code";
      }

      const response = await fetch(endpoint, {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      setLoading(false);
      setSuccess(true);

      setTimeout(() => {
        navigate(type === "code" ? "/code-result" : "/comparison", {
          state: data
        });
      }, 1000);

    } catch (error) {
      console.error(error);
      setLoading(false);
      alert("Comparison failed");
    }
  };
//new change end 17/4



  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 40,
        background:
          "linear-gradient(-45deg,#0f172a,#1e293b,#020617,#1e1b4b)",
        backgroundSize: "400% 400%",
        animation: "gradientMove 10s ease infinite"
      }}
    >
      <style>
        {`
        @keyframes gradientMove {
          0% { background-position: 0% 50% }
          50% { background-position: 100% 50% }
          100% { background-position: 0% 50% }
        }
        `}
      </style>

     
     

 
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
  Intelligent {type?.toUpperCase()} Comparison System
</h1>



     
     
      {/* <p style={{ textAlign: "center", color: "#94a3b8", marginBottom: 50 }}>
        Allowed format: {getAcceptedType()}
      </p> */}

      <div
        style={{
          display: "flex",
          gap: 60,
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: 1000,
          margin: "auto"
        }}
      >
        <UploadBox
          title={`Upload ${type} File 1`}
          file={file1}
          setFile={setFile1}
          accept={getAcceptedType()}
        />
        <UploadBox
          title={`Upload ${type} File 2`}
          file={file2}
          setFile={setFile2}
          accept={getAcceptedType()}
        />
      </div>

      {/* Compare Button */}
      {file1 && file2 && (
        <div style={{ textAlign: "center", marginTop: 70 }}>
          <button
            disabled={loading}
            onClick={compareFiles}
            style={{
              padding: "16px 60px",
              borderRadius: 40,
              border: "none",
              fontSize: 18,
              fontWeight: 700,
              background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
              color: "white",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 10,
              margin: "auto"
            }}
          >
            {loading && <Loader2 size={20} className="spin" />}
            {loading ? "Comparing..." : "Compare Files"}
          </button>

          {success && (
            <div
              style={{
                color: "#22c55e",
                marginTop: 20,
                fontSize: 20,
                display: "flex",
                justifyContent: "center",
                gap: 8
              }}
            >
              <CheckCircle /> Files Compared Successfully!
            </div>
          )}
        </div>
      )}
    </div>
  );
}
