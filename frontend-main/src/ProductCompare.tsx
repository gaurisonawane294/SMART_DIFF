// import React, { useState } from "react";
// import axios from "axios";

// interface Product {
//   platform: string;
//   price: number;
//   rating: number;
// }

// interface ResultData {
//   name: string;
//   products: Product[];
//   best: Product;
// }

// const ProductCompare: React.FC = () => {
//   const [url, setUrl] = useState<string>("");
//   const [result, setResult] = useState<ResultData | null>(null);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     const res = await axios.post<ResultData>(
//       "http://127.0.0.1:5000/product_result",
//       { url }
//     );

//     setResult(res.data);
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Paste Product Link</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           value={url}
//           placeholder="Enter product link"
//           onChange={(e) => setUrl(e.target.value)}
//           style={{ width: "400px", padding: "10px" }}
//         />
//         <button type="submit" style={{ marginLeft: "10px" }}>
//           Compare
//         </button>
//       </form>

//       {result && (
//         <div style={{ marginTop: "20px" }}>
//           <h3>Product Name: {result.name}</h3>

//           <table border={1} cellPadding={10}>
//             <thead>
//               <tr>
//                 <th>Platform</th>
//                 <th>Price</th>
//                 <th>Rating</th>
//               </tr>
//             </thead>
//             <tbody>
//               {result.products.map((p, index) => (
//                 <tr key={index}>
//                   <td>{p.platform}</td>
//                   <td>₹{p.price}</td>
//                   <td>{p.rating}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           <h3>
//             Best: {result.best.platform} - ₹{result.best.price}
//           </h3>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProductCompare;

// new code-------------------------------



import React, { useState } from "react";
import axios from "axios";
import {
  Upload,
  ShoppingCart,
  Loader2,
  CheckCircle,
  AlignCenter
} from "lucide-react";

interface Product {
  platform: string;
  price: number;
  rating: number;
}

interface ResultData {
  name: string;
  products: Product[];
  best: Product;
}

export default function ProductCompare() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResultData | null>(null);
  const [progress, setProgress] = useState(0);

  const handleCompare = async () => {
    if (!url) return;

    setLoading(true);
    setProgress(0);

    let val = 0;
    const interval = setInterval(() => {
      val += 10;
      setProgress(val);
      if (val >= 100) clearInterval(interval);
    }, 120);

    try {
      const res = await axios.post<ResultData>(
        "http://127.0.0.1:5000/product_result",
        { url }
      );

      setResult(res.data);
    } catch (error) {
      console.error(error);
      alert("Comparison failed");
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
      <style>
        {`
          @keyframes bg {
            0% { background-position: 0% 50% }
            50% { background-position: 100% 50% }
            100% { background-position: 0% 50% }
          }
        `}
      </style>

      {/* <h1
        style={{
          textAlign: "center",
          fontSize: 42,
          fontWeight: 900,
          marginBottom: 50,
          marginTop: 40,
          background:
            "linear-gradient(90deg,#ec4899,#be185d,#8b5cf6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}
      >
        PRODUCT COMPARISON
      </h1> */}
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
        Product Comparison System
      </h1>

      {/* Input Box */}
      <div
        style={{
          maxWidth: 700,
          margin: "auto",
          borderRadius: 20,
          padding: 30,
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(20px)",
          border: "2px solid rgba(255,255,255,0.2)"
        }}
      >
        <div style={{ textAlign: "center" }}>
          <ShoppingCart size={55} color="#3b82f6" />
          <h3 style={{ color: "#fff", marginTop: 10 }}>
            Paste Product Link
          </h3>

          <input
            type="text"
            placeholder="Paste product URL here..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            style={{
              marginTop: 15,
              padding: 12,
              borderRadius: 10,
              border: "none",
              width: "90%",
              outline: "none"
            }}
          />

          {progress > 0 && (
            <div
              style={{
                width: "90%",
                height: 6,
                borderRadius: 10,
                background: "rgba(255,255,255,0.2)",
                margin: "15px auto"
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  borderRadius: 10,
                  background:
                    "linear-gradient(90deg,#ec4899,#8b5cf6)"
                }}
              />
            </div>
          )}

          <button
            onClick={handleCompare}
            disabled={loading}
            style={{
              marginTop: 20,
              padding: "14px 50px",
              borderRadius: 40,
              border: "none",
              fontSize: 18,
              fontWeight: 700,
              background:
                "linear-gradient(135deg,#3b82f6,#8b5cf6)",
              color: "#fff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginInline: "auto"
            }}
          >
            {loading && <Loader2 size={18} />}
            {loading ? "Comparing..." : "Compare"}
          </button>
        </div>
      </div>

      {/* Result Table */}
      {result && (
        <div
          style={{
            maxWidth: 800,
            margin: "50px auto",
            borderRadius: 20,
            padding: 30,
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "2px solid rgba(255,255,255,0.2)",
            color: "white"
          }}
        >
          <h2>{result.name}</h2>

          <table
            style={{
              width: "100%",
              marginTop: 20,
              borderCollapse: "collapse"
            }}
          >
            <thead>
              <tr>
                <th>Platform</th>
                <th>Price</th>
                <th>Rating</th>
              </tr>
            </thead>

            <tbody>
              {result.products.map((p, index) => (
                <tr key={index}>
                  <td>{p.platform}</td>
                  <td>₹{p.price}</td>
                  <td>{p.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div
            style={{
              marginTop: 25,
              color: "#22c55e",
              fontSize: 20,
              fontWeight: 700
            }}
          >
            <CheckCircle size={18} /> Best Option:
            {` ${result.best.platform} - ₹${result.best.price}`}
          </div>
        </div>
      )}
    </div>
  );
}