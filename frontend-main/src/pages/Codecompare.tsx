// // 
// import { useNavigate } from "react-router-dom";
// import React, { useState } from "react";
// import axios from "axios";


// type DiffLine = {
//   type: "added" | "removed" | "same";
//   line: string;
// };

// const Codecompare: React.FC = () => {
//   const navigate = useNavigate();
//   const [file1, setFile1] = useState<File | null>(null);
//   const [file2, setFile2] = useState<File | null>(null);

// const handleCompare = async () => {
//   if (!file1 || !file2) {
//     alert("Please upload both files");
//     return;
//   }

//   const formData = new FormData();
//   formData.append("file1", file1);
//   formData.append("file2", file2);

//   try {
//     const res = await axios.post("http://localhost:5000/compare-code", formData);

//     navigate("/comparison-result", {
//       state: {
//         diff: res.data.diff,
//         similarity: res.data.similarity || 0,
//         language1: res.data.language1 || "File 1",
//         language2: res.data.language2 || "File 2",
//         txt_download: res.data.txt_download,
//         pdf_download: res.data.pdf_download
//       }
//     });

//   } catch (error: any) {
//   console.error("FULL ERROR:", error);
//   console.error("RESPONSE:", error.response?.data);
//   alert("Error comparing files");
//   }
// };


//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Code Comparison Feature</h2>

//       {/* Upload Section */}
//       <div>
//         <input type="file" onChange={(e) => setFile1(e.target.files?.[0] || null)} />
//         <input type="file" onChange={(e) => setFile2(e.target.files?.[0] || null)} />
//       </div>

//       <button onClick={handleCompare} style={{ marginTop: "10px" }}>
//         Compare Code
//       </button>

//       {/* Result Section */}
//     </div>
//   );
// };

// export default Codecompare;


import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import axios from "axios";

type DiffLine = {
  type: "added" | "removed" | "same";
  line: string;
};

const Codecompare: React.FC = () => {
  const navigate = useNavigate();
  const [file1, setFile1] = useState<File | null>(null);
  const [file2, setFile2] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async () => {
    if (!file1 || !file2) {
      alert("Please upload both files");
      return;
    }

    const formData = new FormData();
    formData.append("file1", file1);
    formData.append("file2", file2);

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/compare-code",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      console.log("BACKEND RESPONSE:", res.data);

      if (!res.data.success) {
        alert(res.data.error || "Comparison failed");
        return;
      }

      navigate("/code-result", {
        state: {
          diff: res.data.diff,
          similarity: res.data.similarity || 0,
          language1: res.data.language1 || "File 1",
          language2: res.data.language2 || "File 2",
          txt_download: res.data.txt_download,
          pdf_download: res.data.pdf_download
        }
      });

    } catch (error: any) {
      console.error("FULL ERROR:", error);
      console.error("RESPONSE:", error.response?.data);
      alert(error.response?.data?.error || "Error comparing files");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Code Comparison Feature</h2>

      <div>
        <input
          type="file"
          onChange={(e) => setFile1(e.target.files?.[0] || null)}
        />
        <input
          type="file"
          onChange={(e) => setFile2(e.target.files?.[0] || null)}
        />
      </div>

      <button onClick={handleCompare} style={{ marginTop: "10px" }}>
        {loading ? "Comparing..." : "Compare Code"}
      </button>
    </div>
  );
};

export default Codecompare;