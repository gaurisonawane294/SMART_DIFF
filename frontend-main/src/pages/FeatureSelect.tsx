// import { useNavigate } from "react-router-dom";
// import {
//   FileText,
//   Image,
//   FileSpreadsheet,
//   FileCode,
//   Layers,
//   ShoppingCart
// } from "lucide-react";

// interface CardProps {
//   title: string;
//   icon: React.ReactNode;
//   route: string;
//   gradient: string;
// }

// function FeatureCard({ title, icon, route, gradient }: CardProps) {
//   const navigate = useNavigate();

//   return (
//     <div
//       onClick={() => navigate(route)}
//       style={{
//         position: "relative",
//         background: "rgba(255,255,255,0.05)",
//         backdropFilter: "blur(20px)",
//         borderRadius: 28,
//         padding: "70px 25px",
//         textAlign: "center",
//         cursor: "pointer",
//         transition: "all 0.4s ease",
//         border: "1px solid rgba(255,255,255,0.12)",
//         overflow: "hidden"
//       }}
//       onMouseEnter={(e) => {
//         e.currentTarget.style.transform = "scale(1.07) translateY(-12px)";
//         e.currentTarget.style.boxShadow = `0 0 40px ${gradient}`;
//       }}
//       onMouseLeave={(e) => {
//         e.currentTarget.style.transform = "scale(1)";
//         e.currentTarget.style.boxShadow = "none";
//       }}
//     >
//       {/* Glow border */}
//       <div
//         style={{
//           position: "absolute",
//           inset: 0,
//           borderRadius: 28,
//           padding: 2,
//           background: gradient,
//           WebkitMask:
//             "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
//           WebkitMaskComposite: "xor",
//           opacity: 0.4
//         }}
//       />

     
//       {/* Icon circle */}
//       <div
//         style={{
//           width: 90,
//           height: 90,
//           margin: "auto",
//           marginBottom: 25,
//           borderRadius: "50%",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           background: gradient,
//           boxShadow: "0 15px 30px rgba(0,0,0,0.4)"
//         }}
//       >
//         {icon}
//       </div>

//       <h3
//         style={{
//           color: "white",
//           fontSize: 22,
//           fontWeight: 600,
//           letterSpacing: 1
//         }}
//       >
//         {title}
//       </h3>

//       <p
//         style={{
//           color: "rgba(255,255,255,0.65)",
//           fontSize: 14,
//           marginTop: 12
//         }}
//       >
//         Upload files → Compare → View differences
//       </p>
//     </div>
//   );
// }

// export default function FeatureSelect() {
//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         padding: 60,
//         background:
//           "linear-gradient(-45deg,#020617,#0f172a,#1e293b,#020617)",
//         backgroundSize: "400% 400%",
//         animation: "gradientMove 12s ease infinite"
//       }}
//     >
//       {/* Animation */}
//       <style>
//         {`
//         @keyframes gradientMove {
//           0% {background-position:0% 50%}
//           50% {background-position:100% 50%}
//           100% {background-position:0% 50%}
//         }
//       `}
//       </style>

//       <h1
//         style={{
//           color: "white",
//           textAlign: "center",
//           marginBottom: 10,
//           marginTop: 60,
//           fontSize: 44,
//           fontWeight: "bold",
//           letterSpacing: 2
//         }}
//       >
//         🚀 Smart File Comparison Tool
//       </h1>

//       <p
//         style={{
//           textAlign: "center",
//           color: "rgba(255,255,255,0.6)",
//           marginBottom: 60,
//           fontSize: 16
//         }}
//       >
//         Compare PDF, Excel, Images, Text and Multiple Formats instantly
//       </p>

//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
//           gap: 40,
//           maxWidth: 1150,
//           margin: "auto"
//         }}
//       >
//         <FeatureCard
//           title="PDF Compare"
//           icon={<FileText size={42} color="white" />}
//           route="/compare"
//           gradient="linear-gradient(135deg,#3b82f6,#2563eb)"
//         />

//         <FeatureCard
//           title="Excel Compare"
//           icon={<FileSpreadsheet size={42} color="white" />}
//           route="/compare"
//           gradient="linear-gradient(135deg,#8b5cf6,#6d28d9)"
//         />

//         <FeatureCard
//           title="Image Compare"
//           icon={<Image size={42} color="white" />}
//           route="/compare"
//           gradient="linear-gradient(135deg,#22c55e,#15803d)"
//         />

//         <FeatureCard
//           title="Text Compare"
//           icon={<FileCode size={42} color="white" />}
//           route="/compare"
//           gradient="linear-gradient(135deg,#f59e0b,#d97706)"
//         />

//         <FeatureCard
//           title="MultiFormat Compare"
//           icon={<Layers size={42} color="white" />}
//           route="/compare"
//           gradient="linear-gradient(135deg,#06b6d4,#0e7490)"
//         />

//         <FeatureCard
//           title="Product Compare"
//           icon={<ShoppingCart size={42} color="white" />}
//           route="/compare"
//           gradient="linear-gradient(135deg,#ec4899,#be185d)"
//         />
//       </div>
//     </div>
//   );
// }



// Main code 

// import { useNavigate } from "react-router-dom";
// import {
//   FileText,
//   Image,
//   FileSpreadsheet, 
//   FileCode,
//   Layers,
//   ShoppingCart,
//   Link,
//   FolderOpen
// } from "lucide-react";


// interface CardProps {
//   title: string;
//   icon: React.ReactNode;
//   route: string;
//   gradient: string;
// }

// /* ---------- Feature Card ---------- */
// function FeatureCard({ title, icon, route, gradient }: CardProps) {
//   const navigate = useNavigate();

//   return (
//     <div
//       onClick={() => navigate(route)}
//       style={{
//         position: "relative",
//         background: "rgba(255,255,255,0.05)",
//         backdropFilter: "blur(20px)",
//         borderRadius: 28,
//         padding: "clamp(40px,6vw,70px) clamp(15px,4vw,25px)",
//         textAlign: "center",
//         cursor: "pointer",
//         transition: "all 0.4s ease",
//         border: "1px solid rgba(255,255,255,0.12)",
//         overflow: "hidden"
//       }}
//       onMouseEnter={(e) => {
//         e.currentTarget.style.transform = "scale(1.07) translateY(-12px)";
//         e.currentTarget.style.boxShadow = `0 0 40px ${gradient}`;
//       }}
//       onMouseLeave={(e) => {
//         e.currentTarget.style.transform = "scale(1)";
//         e.currentTarget.style.boxShadow = "none";
//       }}
//     >
//       {/* Glow Border */}
//       <div
//         style={{
//           position: "absolute",
//           inset: 0,
//           borderRadius: 28,
//           padding: 2,
//           background: gradient,
//           WebkitMask:
//             "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
//           WebkitMaskComposite: "xor",
//           opacity: 0.4
//         }}
//       />

//       {/* Icon */}
//       <div
//         style={{
//           width: "clamp(60px,8vw,90px)",
//           height: "clamp(60px,8vw,90px)",
//           margin: "auto",
//           marginBottom: 25,
//           borderRadius: "50%",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           background: gradient,
//           boxShadow: "0 15px 30px rgba(0,0,0,0.4)"
//         }}
//       >
//         {icon}
//       </div>

//       <h3
//         style={{
//           color: "white",
//           fontSize: "clamp(18px,2vw,22px)",
//           fontWeight: 600,
//           letterSpacing: 1
//         }}
//       >
//         {title}
//       </h3>

//       <p
//         style={{
//           color: "rgba(255,255,255,0.65)",
//           fontSize: 14,
//           marginTop: 12
//         }}
//       >
//         Upload files → Compare → View differences
//       </p>
//     </div>
//   );
// }

// /* ---------- Main Page ---------- */
// export default function FeatureSelect() {
//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         padding: "clamp(20px,5vw,60px)",
//         background:
//           "linear-gradient(-45deg,#020617,#0f172a,#1e293b,#020617)",
//         backgroundSize: "400% 400%",
//         animation: "gradientMove 12s ease infinite"
//       }}
//     >
//       {/* Background Animation */}
//       <style>
//         {`
//         @keyframes gradientMove {
//           0% {background-position:0% 50%}
//           50% {background-position:100% 50%}
//           100% {background-position:0% 50%}
//         }
//       `}
//       </style>

//       {/* Title */}
//       <h1
//         style={{
//           color: "white",
//           textAlign: "center",
//           marginBottom: 10,
//           marginTop: 40,
//           fontSize: "clamp(28px,5vw,44px)",
//           fontWeight: "bold",
//           letterSpacing: 2
//         }}
//       >
//         🚀 Smart File Comparison Tool
//       </h1>

//       <p
//         style={{
//           textAlign: "center",
//           color: "rgba(255,255,255,0.6)",
//           marginBottom: 60,
//           fontSize: "clamp(14px,2vw,16px)"
//         }}
//       >
//         Compare PDF, Excel, Images, Text and Multiple Formats instantly
//       </p>

//       {/* Responsive Grid */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
//           gap: "clamp(20px,4vw,40px)",
//           maxWidth: 1150,
//           margin: "auto"
//         }}
//       >
       
//         <FeatureCard
//           title="PDF Compare"
//           icon={<FileText size={42} color="white" />}
//           route="/upload/pdf"
//           gradient="linear-gradient(135deg,#3b82f6,#2563eb)"
          
//         />
     
//         <FeatureCard
//           title="Excel Compare"
//           icon={<FileSpreadsheet size={42} color="white" />}
//           route="/upload/excel"
//           gradient="linear-gradient(135deg,#8b5cf6,#6d28d9)"
//         />

//         <FeatureCard
//           title="Image Compare"
//           icon={<Image size={42} color="white" />}
//           route="/upload/image"
//           gradient="linear-gradient(135deg,#22c55e,#15803d)"
//         />

//         <FeatureCard
//           title="Text Compare"
//           icon={<FileCode size={42} color="white" />}
//           route="/upload/text"
//           gradient="linear-gradient(135deg,#f59e0b,#d97706)"
//         />

//         <FeatureCard
//           title="MultiFormat Compare"
//           icon={<Layers size={42} color="white" />}
//           route="/upload/multiformat"
//           gradient="linear-gradient(135deg,#06b6d4,#0e7490)"
//         />

//         <FeatureCard
//           title="Product Compare"
//           icon={<ShoppingCart size={42} color="white" />}
//           route="/product-compare"    /*new change 8/4*/ 
//           gradient="linear-gradient(135deg,#ec4899,#be185d)"
//         />

//         <FeatureCard
//           title="Bulk Comparison"
//           icon={<FolderOpen size={42} color="white" />}
//           route="/bulk"
//           gradient="linear-gradient(135deg,#06b6d4,#0e7490)"
//         />

//         <FeatureCard
//           title="Link Compare"
//           icon={<FileText size={42} color="white" />}
//           route="/url-upload/article"
//           gradient="linear-gradient(135deg,#06b6d4,#2563eb)"
//         />

//         <FeatureCard
//         title="Code Compare"
//         icon={<FileCode size={42} color="white" />}
//         route="/upload/code"
//         gradient="linear-gradient(135deg,#14b8a6,#0f766e)"
//       />
//       </div>
//     </div>
//   );
// }






// new code may29
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Image,
  FileSpreadsheet,
  FileCode,
  Layers,
  ShoppingCart,
  Link as LinkIcon,
  FolderOpen,
  Code2
} from "lucide-react";

interface CardProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  route: string;
  gradient: string;
}

/* ---------- Feature Card ---------- */
function FeatureCard({ title, subtitle, icon, route, gradient }: CardProps) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(route)}
      style={{
        position: "relative",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(18px)",
        borderRadius: 22,
        padding: "26px 18px",
        textAlign: "center",
        cursor: "pointer",
        transition: "all 0.35s ease",
        border: "1px solid rgba(255,255,255,0.12)"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow = `0 0 25px ${gradient}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0px)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      
      {/* Icon circle */}
      <div
        style={{
          width: 60,
          height: 60,
          margin: "auto",
          marginBottom: 16,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: gradient
        }}
      >
        {icon}
      </div>

      <h3 style={{ color: "white", fontSize: 18, fontWeight: 600 }}>
        {title}
      </h3>

      <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 13 }}>
        {subtitle}
      </p>
    </div>
  );
}

/* ---------- Main Page ---------- */
export default function FeatureSelect() {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background:
          "linear-gradient(-45deg,#020617,#0f172a,#1e293b,#020617)",
      }}
    >
      <h1
        style={{
          color: "white",
          textAlign: "center",
          marginBottom: 10,
          fontSize: 30,
          marginTop:30,
          fontWeight: "bold",
          
        }}
      >
      {/* SELECT THE FEATURES */}
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "rgba(255,255,255,0.6)",
          marginBottom: 10
        }}
      >
        {/* Powerful tools to analyse and detect differences instantly */}
      </p>

      {/* iLovePDF Style Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 260px)",  // ⭐ fixed 3x3 layout
          justifyContent: "center",
          gap: "28px",
          marginTop: "110px"
        }}
      >
        <FeatureCard
          title="PDF"
          subtitle="Detect document changes instantly"
          icon={<FileText size={28} color="white" />}
          route="/upload/pdf"
          gradient="linear-gradient(135deg,#3b82f6,#2563eb)"
        />

        <FeatureCard
          title="Excel"
          subtitle="Spot data differences in seconds"
          icon={<FileSpreadsheet size={28} color="white" />}
          route="/upload/excel"
          gradient="linear-gradient(135deg,#8b5cf6,#6d28d9)"
        />

        <FeatureCard
          title="Images"
          subtitle="Find visual changes easily"
          icon={<Image size={28} color="white" />}
          route="/upload/image"
          gradient="linear-gradient(135deg,#22c55e,#15803d)"
        />

        <FeatureCard
          title="Text"
          subtitle="Compare documents line-by-line"
          icon={<FileCode size={28} color="white" />}
          route="/upload/text"
          gradient="linear-gradient(135deg,#f59e0b,#d97706)"
        />

        <FeatureCard
          title="MultiFormat"
          subtitle="All file types in one place"
          icon={<Layers size={28} color="white" />}
          route="/upload/multiformat"
          gradient="linear-gradient(135deg,#06b6d4,#0e7490)"
        />

        <FeatureCard
          title="Product"
          subtitle="Analyse product differences"
          icon={<ShoppingCart size={28} color="white" />}
          route="/product-compare"
          gradient="linear-gradient(135deg,#ec4899,#be185d)"
        />

        <FeatureCard
          title="Bulk Files"
          subtitle="Compare multiple files at once"
          icon={<FolderOpen size={28} color="white" />}
          route="/bulk"
          gradient="linear-gradient(135deg,#f97316,#c2410c)"
        />

        <FeatureCard
          title="Code"
          subtitle="Track code changes smartly"
          icon={<Code2 size={28} color="white" />}
          route="/upload/code"
          gradient="linear-gradient(135deg,#14b8a6,#0f766e)"
        />

        <FeatureCard
          title="URL"
          subtitle="Analyse website differences"
          icon={<LinkIcon size={28} color="white" />}
          route="/url-upload/article"
          gradient="linear-gradient(135deg,#6366f1,#4338ca)"
        />
      </div>
    </div>
  );
}