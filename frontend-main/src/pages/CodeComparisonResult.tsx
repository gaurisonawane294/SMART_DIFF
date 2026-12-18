// import { useLocation, Link } from "react-router-dom";

// export default function CodeComparisonResult() {
//   const location = useLocation();
//   const state = location.state as any;

//   const diffData = state?.diff || [];
//   const similarity = state?.similarity || 0;
//   const language1 = state?.language1 || "File 1";
//   const language2 = state?.language2 || "File 2";

//   const differences = diffData.filter(
//     (item: any) => item.type !== "same"
//   ).length;

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "#0f172a",
//         padding: "40px",
//         color: "#fff"
//       }}
//     >
//       <h1 style={{ marginBottom: "30px" }}>Code Comparison Result</h1>

//       {/* Summary cards */}
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           marginBottom: "30px",
//           flexWrap: "wrap"
//         }}
//       >
//         <div
//           style={{
//             background: "rgba(59,130,246,0.1)",
//             padding: "20px",
//             borderRadius: "12px",
//             minWidth: "220px"
//           }}
//         >
//           <h3>{similarity}%</h3>
//           <p>Similarity Score</p>
//         </div>

//         <div
//           style={{
//             background: "rgba(239,68,68,0.1)",
//             padding: "20px",
//             borderRadius: "12px",
//             minWidth: "220px"
//           }}
//         >
//           <h3>{differences}</h3>
//           <p>Differences Found</p>
//         </div>
//       </div>

//       {/* File names */}
//       <h3 style={{ marginBottom: "20px" }}>
//         {language1} vs {language2}
//       </h3>

//       {/* Diff UI */}
//       <div
//         style={{
//           background: "rgba(255,255,255,0.05)",
//           borderRadius: "12px",
//           padding: "20px",
//           fontFamily: "monospace"
//         }}
//       >
//         {diffData.map((item: any, index: number) => (
//           <div
//             key={index}
//             style={{
//               padding: "6px 10px",
//               marginBottom: "4px",
//               borderRadius: "6px",
//               background:
//                 item.type === "added"
//                   ? "rgba(34,197,94,0.12)"
//                   : item.type === "removed"
//                   ? "rgba(239,68,68,0.12)"
//                   : "transparent",
//               color:
//                 item.type === "added"
//                   ? "#22c55e"
//                   : item.type === "removed"
//                   ? "#ef4444"
//                   : "#cbd5e1"
//             }}
//           >
//             {item.type === "added"
//               ? "+ "
//               : item.type === "removed"
//               ? "- "
//               : "  "}
//             {item.line}
//           </div>
//         ))}
//       </div>

//       <Link
//         to="/codecompare"
//         style={{
//           marginTop: "30px",
//           display: "inline-block",
//           color: "#3b82f6",
//           textDecoration: "none"
//         }}
//       >
//         ← Back
//       </Link>
//     </div>
//   );
// }

// import { useLocation, Link } from "react-router-dom";

// export default function CodeComparisonResult() {
//   const location = useLocation();
//   const state = location.state as any;

//   // ✅ SAFETY CHECK (VERY IMPORTANT)
//   if (!state || !state.diff) {
//     return (
//       <div style={{ color: "white", padding: "40px" }}>
//         <h2>No comparison data found</h2>
//         <Link to="/upload/code" style={{ color: "#3b82f6" }}>
//           Go Back
//         </Link>
//       </div>
//     );
//   }

//   const diffData = state.diff;
//   const similarity = state.similarity || 0;
//   const language1 = state.language1 || "File 1";
//   const language2 = state.language2 || "File 2";

//   const differences = diffData.filter(
//     (item: any) => item.type !== "same"
//   ).length;

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "#0f172a",
//         padding: "40px",
//         color: "#fff"
//       }}
//     >
//       <h1 style={{ marginBottom: "30px" }}>
//         Code Comparison Result
//       </h1>

//       {/* Summary */}
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           marginBottom: "30px",
//           flexWrap: "wrap"
//         }}
//       >
//         <div
//           style={{
//             background: "rgba(59,130,246,0.1)",
//             padding: "20px",
//             borderRadius: "12px",
//             minWidth: "220px"
//           }}
//         >
//           <h3>{similarity}%</h3>
//           <p>Similarity Score</p>
//         </div>

//         <div
//           style={{
//             background: "rgba(239,68,68,0.1)",
//             padding: "20px",
//             borderRadius: "12px",
//             minWidth: "220px"
//           }}
//         >
//           <h3>{differences}</h3>
//           <p>Differences Found</p>
//         </div>
//       </div>

//       {/* File names */}
//       <h3 style={{ marginBottom: "20px" }}>
//         {language1} vs {language2}
//       </h3>

//       {/* Diff UI */}
//       <div
//         style={{
//           background: "rgba(255,255,255,0.05)",
//           borderRadius: "12px",
//           padding: "20px",
//           fontFamily: "monospace",
//           maxHeight: "500px",
//           overflowY: "auto"
//         }}
//       >
//         {diffData.length === 0 ? (
//           <p>No differences found</p>
//         ) : (
//           diffData.map((item: any, index: number) => (
//             <div
//               key={index}
//               style={{
//                 padding: "6px 10px",
//                 marginBottom: "4px",
//                 borderRadius: "6px",
//                 background:
//                   item.type === "added"
//                     ? "rgba(34,197,94,0.12)"
//                     : item.type === "removed"
//                     ? "rgba(239,68,68,0.12)"
//                     : "transparent",
//                 color:
//                   item.type === "added"
//                     ? "#22c55e"
//                     : item.type === "removed"
//                     ? "#ef4444"
//                     : "#cbd5e1"
//               }}
//             >
//               {item.type === "added"
//                 ? "+ "
//                 : item.type === "removed"
//                 ? "- "
//                 : "  "}
//               {item.line}
//             </div>
//           ))
//         )}
//       </div>

//       {/* Back Button */}
//       <Link
//         to="/upload/code"
//         style={{
//           marginTop: "30px",
//           display: "inline-block",
//           color: "#3b82f6",
//           textDecoration: "none"
//         }}
//       >
//         ← Back
//       </Link>
//     </div>
//   );
// }

import { useLocation, Link } from "react-router-dom";

export default function CodeComparisonResult() {
  const location = useLocation();
  const state = location.state as any;

  // ✅ SAFETY CHECK
  if (!state || !state.diff) {
    return (
      <div style={{ color: "white", padding: "40px" }}>
        <h2>No comparison data found</h2>
        <Link to="/upload/code" style={{ color: "#3b82f6" }}>
          Go Back
        </Link>
      </div>
    );
  }

  const diffData = state.diff;
  const similarity = state.similarity || 0;
  const language1 = state.language1 || "File 1";
  const language2 = state.language2 || "File 2";

  // 🔥 ADVANCED ANALYSIS
  const added = diffData.filter((d: any) => d.type === "added").length;
  const removed = diffData.filter((d: any) => d.type === "removed").length;
  const same = diffData.filter((d: any) => d.type === "same").length;

  const total = added + removed + same;
  const differences = added + removed;

  // 🔥 SMART SUMMARY TEXT
  let summary = "";

  if (similarity > 90) {
    summary = "The code files are almost identical with very minor or no changes.";
  } else if (similarity > 70) {
    summary = "The code files are largely similar with some modifications.";
  } else if (similarity > 40) {
    summary = "The code files show moderate differences with noticeable changes.";
  } else {
    summary = "The code files are significantly different with major changes.";
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        padding: "40px",
        color: "#fff"
      }}
    >
      {/* HEADER */}
      <h1 style={{ marginBottom: "30px" }}>
        Code Comparison Result
      </h1>

      {/* SUMMARY CARDS */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
          flexWrap: "wrap"
        }}
      >
        <div style={cardStyleBlue}>
          <h3>{similarity}%</h3>
          <p>Similarity Score</p>
        </div>

        <div style={cardStyleRed}>
          <h3>{differences}</h3>
          <p>Total Changes</p>
        </div>

        <div style={cardStyleGreen}>
          <h3>{same}</h3>
          <p>Unchanged Lines</p>
        </div>
      </div>

      {/* 🔥 SUMMARY REPORT */}
      <div style={summaryBox}>
        <h3 style={{ marginBottom: "10px" }}>Summary Report</h3>
        <p style={{ color: "#cbd5e1" }}>{summary}</p>

        <ul style={{ marginTop: "10px", color: "#94a3b8" }}>
          <li>Added Lines: {added}</li>
          <li>Removed Lines: {removed}</li>
          <li>Total Lines Compared: {total}</li>
        </ul>
      </div>

      {/* FILE NAMES */}
      <h3 style={{ margin: "30px 0 15px 0" }}>
        {language1} vs {language2}
      </h3>

      {/* DIFF VIEW */}
      <div
        style={{
          background: "rgba(255,255,255,0.05)",
          borderRadius: "12px",
          padding: "20px",
          fontFamily: "monospace",
          maxHeight: "500px",
          overflowY: "auto"
        }}
      >
        {diffData.length === 0 ? (
          <p>No differences found</p>
        ) : (
          diffData.map((item: any, index: number) => (
            <div
              key={index}
              style={{
                padding: "6px 10px",
                marginBottom: "4px",
                borderRadius: "6px",
                background:
                  item.type === "added"
                    ? "rgba(34,197,94,0.12)"
                    : item.type === "removed"
                    ? "rgba(239,68,68,0.12)"
                    : "transparent",
                color:
                  item.type === "added"
                    ? "#22c55e"
                    : item.type === "removed"
                    ? "#ef4444"
                    : "#cbd5e1"
              }}
            >
              {item.type === "added"
                ? "+ "
                : item.type === "removed"
                ? "- "
                : "  "}
              {item.line}
            </div>
          ))
        )}
      </div>

      {/* BACK */}
      <Link
        to="/upload/code"
        style={{
          marginTop: "30px",
          display: "inline-block",
          color: "#3b82f6",
          textDecoration: "none"
        }}
      >
        ← Back
      </Link>
    </div>
  );
}

/* 🔥 STYLES */
const cardStyleBlue = {
  background: "rgba(59,130,246,0.1)",
  padding: "20px",
  borderRadius: "12px",
  minWidth: "200px"
};

const cardStyleRed = {
  background: "rgba(239,68,68,0.1)",
  padding: "20px",
  borderRadius: "12px",
  minWidth: "200px"
};

const cardStyleGreen = {
  background: "rgba(34,197,94,0.1)",
  padding: "20px",
  borderRadius: "12px",
  minWidth: "200px"
};

const summaryBox = {
  background: "rgba(255,255,255,0.05)",
  padding: "20px",
  borderRadius: "12px",
  border: "1px solid rgba(255,255,255,0.1)"
};