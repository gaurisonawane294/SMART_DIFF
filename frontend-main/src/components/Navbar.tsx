// import { Link } from 'react-router-dom';
// import { FileText } from 'lucide-react';

// function Navbar() {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark fixed-top" style={{
//       background: 'linear-gradient(135deg, #1e293b 0%, #334155 50%)',
//       backdropFilter: 'blur(10px)',
//       boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)'
//     }}>
//       <div className="container">
//         <Link className="navbar-brand d-flex align-items-center" to="/" style={{ fontWeight: '700', fontSize: '1.5rem' }}>
//           <FileText size={32} className="me-2" style={{ color: '#3b82f6' }} />
//           <span style={{
//             background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
//             WebkitBackgroundClip: 'text',
//             WebkitTextFillColor: 'transparent'
//           }}>
//             SmartDiff
//           </span>
//         </Link>

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//           aria-controls="navbarNav"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarNav">
//           <ul className="navbar-nav ms-auto">
//             <li className="nav-item">
//               <Link className="nav-link" to="/" style={{ fontWeight: '500' }}>Home</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/upload" style={{ fontWeight: '500' }}>Upload Files</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/dashboard" style={{ fontWeight: '500' }}>Dashboard</Link>
//             </li>
//             <li className="nav-item ms-3">
//               <Link
//                 className="btn btn-sm px-4"
//                 to="/upload"
//                 style={{
//                   background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
//                   border: 'none',
//                   borderRadius: '25px',
//                   fontWeight: '600',
//                   transition: 'all 0.3s ease',
//                   color: 'white'
//                 }}
//               >
//                 Get Started
//               </Link>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;




import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import logo from "/src/assets/smartdifflogo.png";
import "./Navbar.css";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top custom-navbar">
      <div className="container">

        {/* LOGO + BRAND NAME */}
        <Link className="navbar-brand brand-container" to="/">
          <img
            src={logo}
            alt="SmartDiff Logo"
            className="navbar-logo"
          />
          {/* <span className="brand-text">
            SmartDiff
          </span> */}
          <span className="brand-text">Smart<span style={{color:"#a78bfa"}}>Diff</span></span>
        
        </Link>

            {/* <h1 className="brand-text">
  Advanced <span className="gradient-text">File Comparison</span> Tool
</h1> */}

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV LINKS */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link nav-custom" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-custom" to="/upload">Upload Files</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-custom" to="/dashboard">Dashboard</Link>
            </li>

            <li className="nav-item ms-3">
              <Link className="btn get-started-btn" to="/upload">
                Get Started
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
