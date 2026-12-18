// import { Link } from 'react-router-dom';
// import { FileText, Zap, Shield, BarChart3, Upload, GitCompare, Download, MessageCircleCodeIcon } from 'lucide-react';

// function HomePage() {
//   return (
//     <div style={{ background: '#0f172a' }}>
//       <div
//         style={{
//           background: 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #1e3a8a 100%)',
//           minHeight: '100vh',
//           paddingTop: '80px',
//           position: 'relative',
//           overflow: 'hidden'
//         }}
//       >
//         <div
//           style={{
//             position: 'absolute',
//             top: 0,
//             left: 0,
//             right: 0,
//             bottom: 0,
//             backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
//             pointerEvents: 'none'
//           }}
//         />

//         <div className="container position-relative" style={{ paddingTop: '4rem', paddingBottom: '6rem'}}>
//           <div className="row align-items-center">
//             <div className="col-lg-6 mb-5 mb-lg-0">
//               <div style={{ animation: 'fadeInUp 1s ease-out' }}>
//                 <h1
//                   style={{
//                     fontSize: 'clamp(2.5rem, 5vw, 4rem)',
//                     fontWeight: '800',
//                     marginBottom: '1.5rem',
//                     color: '#fff',
//                     lineHeight: '1.2',
//                     marginTop:120
//                   }}
//                 >
//                   Advanced{' '}
//                   <span
//                     style={{
//                       background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
//                       WebkitBackgroundClip: 'text',
//                       WebkitTextFillColor: 'transparent'
//                     }}
//                   >
//                     File Comparison
//                   </span>{' '}
//                   Tool
//                 </h1>

//                 <p
//                   style={{
//                     fontSize: '1.25rem',
//                     color: '#cbd5e1',
//                     marginBottom: '2rem',
//                     lineHeight: '1.8'
//                   }}
//                 >
//                   Compare PDF, Excel, Images, and Text files with precision. Get detailed analysis,
//                   visual differences, and comprehensive reports in seconds.
//                 </p>

//                 <div className="d-flex gap-3 flex-wrap">
//                   <Link
//                     to="/features"
//                     className="btn btn-lg px-5"
//                     style={{
//                       background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
//                       border: 'none',
//                       borderRadius: '30px',
//                       fontWeight: '600',
//                       color: 'white',
//                       boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)',
//                       transition: 'all 0.3s ease'
//                     }}
//                   >
//                     Get Started
//                   </Link>

//                    {/* <button
//                     className="btn btn-lg btn-outline-light px-5"
//                     style={{
//                       borderRadius: '30px',
//                       fontWeight: '600',
//                       borderWidth: '2px'
//                     }}
//                   >
//                     Learn More
//                   </button> */}
//                 </div>
//               </div>
//             </div> 

//             <div className="col-lg-6">
//               <div
//                 style={{
//                   background: 'rgba(255, 255, 255, 0.05)',
//                   backdropFilter: 'blur(10px)',
//                   borderRadius: '20px',
//                   padding: '3rem',
//                   border: '1px solid rgba(255, 255, 255, 0.1)',
//                   boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
//                   animation: 'float 6s ease-in-out infinite',
//                   marginTop:120
//                 }}
//               >
//                 <div className="text-center" >
//                   <FileText size={120} style={{ color: '#3b82f6', marginBottom: '1rem', }} />
//                   <h3 style={{ color: '#fff', fontWeight: '600', marginBottom: '1rem' }}>
//                     Smart File Analysis
//                   </h3>
//                   <p style={{ color: '#cbd5e1', fontSize: '1.1rem' }}>
//                     Upload, compare, and analyze your files with our advanced comparison engine
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="container py-5" style={{ marginTop: '4rem', marginBottom: '4rem' }}>
//         <div className="text-center mb-5">
//           <h2
//             style={{
//               fontSize: '2.5rem',
//               fontWeight: '700',
//               color: '#fff',
//               marginBottom: '1rem'
//             }}
//           >
//             Why Choose FileCompare?
//           </h2>
//           <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>
//             Powerful features designed for accuracy and efficiency
//           </p>
//         </div>

//         <div className="row g-4">
//           {[
//             {
//               icon: <Zap size={40} />,
//               title: 'Fast Execution',
//               description: 'Compare files in seconds with our optimized algorithms'
//             },
//             {
//               icon: <Shield size={40} />,
//               title: 'Secure & Private',
//               description: 'Your files are processed securely and never stored permanently'
//             },
//             {
//               icon: <BarChart3 size={40} />,
//               title: 'Detailed Reports',
//               description: 'Get comprehensive analysis with visual charts and statistics'
//             },
//             {
//               icon: <GitCompare size={40} />,
//               title: 'Multiple Formats',
//               description: 'Support for PDF, Excel, Images, and Text files'
//             },
//             {
//               icon: <Upload size={40} />,
//               title: 'Easy Upload',
//               description: 'Drag and drop interface for seamless file uploads'
//             },
//             {
//               icon: <Download size={40} />,
//               title: 'Export Results',
//               description: 'Download comparison reports in various formats'
//             }
//           ].map((feature, index) => (
//             <div key={index} className="col-md-6 col-lg-4">
//               <div
//                 style={{
//                   background: 'rgba(255, 255, 255, 0.05)',
//                   backdropFilter: 'blur(10px)',
//                   borderRadius: '15px',
//                   padding: '2rem',
//                   height: '100%',
//                   border: '1px solid rgba(255, 255, 255, 0.1)',
//                   transition: 'all 0.3s ease',
//                   cursor: 'pointer'
//                 }}
//                 className="feature-card"
//               >
//                 <div
//                   style={{
//                     width: '70px',
//                     height: '70px',
//                     borderRadius: '15px',
//                     background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     marginBottom: '1.5rem',
//                     color: 'white'
//                   }}
//                 >
//                   {feature.icon}
//                 </div>
//                 <h4 style={{ color: '#fff', fontWeight: '600', marginBottom: '1rem' }}>
//                   {feature.title}
//                 </h4>
//                 <p style={{ color: '#94a3b8', lineHeight: '1.6', margin: 0 }}>
//                   {feature.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div
//         style={{
//           background: 'linear-gradient(135deg, #1e40af 0%, #7c3aed 100%)',
//           padding: '5rem 0',
//           marginTop: '4rem'
//         }}
//       >
//         <div className="container text-center">
//           <h2 style={{ color: '#fff', fontSize: '2.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
//             Ready to Compare Your Files?
//           </h2>
//           <p style={{ color: '#e0e7ff', fontSize: '1.25rem', marginBottom: '2rem' }}>
//             Start comparing your files today and experience the difference
//           </p>
//           <Link
//             to="/upload/:type"
//             className="btn btn-light btn-lg px-5"
//             style={{
//               borderRadius: '30px',
//               fontWeight: '600',
//               boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
//             }}
//           >
//             Start Comparing Now
//           </Link>
//         </div>
//       </div>

//       <style>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes float {
//           0%, 100% {
//             transform: translateY(0);
//           }
//           50% {
//             transform: translateY(-20px);
//           }
//         }

//         .feature-card:hover {
//           transform: translateY(-10px);
//           box-shadow: 0 20px 40px rgba(59, 130, 246, 0.2);
//           border-color: rgba(59, 130, 246, 0.3) !important;
//         }
//       `}</style>
//     </div>
//   );
// }

// export default HomePage;





// new code 29may

import { Link } from 'react-router-dom';
import { FileText, Zap, Shield, BarChart3, Upload, GitCompare, Download, MessageCircleCodeIcon } from 'lucide-react';

function HomePage() {
  return (
    <div style={{ background: '#0f172a' }}>
      <div
        style={{
          background: 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #1e3a8a 100%)',
          minHeight: '100vh',
          paddingTop: '80px',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
            pointerEvents: 'none'
          }}
        />
        <div className="container position-relative" style={{ paddingTop: '4rem', paddingBottom: '6rem'}}>
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <div style={{ animation: 'fadeInUp 1s ease-out' }}>
                <h1
                  style={{
                    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                    fontWeight: '800',
                    marginBottom: '1.5rem',
                    color: '#fff',
                    lineHeight: '1.2',
                    marginTop:60
                  }}
                >
                  Advanced{' '}
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}
                  >
                    File Comparison
                  </span>{' '}
                  Tool
                </h1>

                <p
                  style={{
                    fontSize: '1.25rem',
                    color: '#cbd5e1',
                    marginBottom: '2rem',
                    lineHeight: '1.8'
                  }}
                >
        SmartDiff compares PDF, Excel, text, and images with precision across multiple formats.
Get instant visual differences, detailed analysis, and reports with bulk processing support.



                </p>

                <div className="d-flex gap-3 flex-wrap">
                  <Link
                    to="/features"
                    className="btn btn-lg px-5"
                    style={{
                      background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                      border: 'none',
                      borderRadius: '30px',
                      fontWeight: '600',
                      color: 'white',
                      boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Get Started
                  </Link>

                   {/* <button
                    className="btn btn-lg btn-outline-light px-5"
                    style={{
                      borderRadius: '30px',
                      fontWeight: '600',
                      borderWidth: '2px'
                    }}
                  >
                    Learn More
                  </button> */}
                </div>
              </div>
            </div> 

            <div className="col-lg-6">
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '20px',
                  padding: '3rem',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                  animation: 'float 6s ease-in-out infinite',
                  marginTop:60
                }}
              >
                <div className="text-center" >
                  <FileText size={90} style={{ color: '#3b82f6', marginBottom: '1rem', justifyContent : 'center',alignContent:'center',display:'flex'}} />
                  <h3 style={{ color: '#fff', fontWeight: '600', marginBottom: '1rem' }}>
                    Smart File Analysis
                  </h3>
                  <p style={{ color: '#cbd5e1', fontSize: '1.1rem' }}>
                    Upload, compare, and analyze your files with our advanced comparison engine
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5" style={{ marginTop: '4rem', marginBottom: '4rem' }}>
        <div className="text-center mb-5">
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              color: '#fff',
              marginBottom: '1rem'
            }}
          >
            Why Choose FileCompare?
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>
            Powerful features designed for accuracy and efficiency
          </p>
        </div>

        <div className="row g-4">
          {[
            {
              icon: <Zap size={40} />,
              title: 'Lightning Fast',
              description: 'Compare files in seconds with our optimized algorithms'
            },
            {
              icon: <Shield size={40} />,
              title: 'Secure & Private',
              description: 'Your files are processed securely and never stored permanently'
            },
            {
              icon: <BarChart3 size={40} />,
              title: 'Detailed Reports',
              description: 'Get comprehensive analysis with visual charts and statistics'
            },
            {
              icon: <GitCompare size={40} />,
              title: 'Multiple Formats',
              description: 'Support for PDF, Excel, Images, and Text files'
            },
            {
              icon: <Upload size={40} />,
              title: 'Easy Upload',
              description: 'Drag and drop interface for seamless file uploads'
            },
            {
              icon: <Download size={40} />,
              title: 'Export Results',
              description: 'Download comparison reports in various formats'
            }
          ].map((feature, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '15px',
                  padding: '2rem',
                  height: '100%',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                className="feature-card"
              >
                <div
                  style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '15px',
                    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.5rem',
                    color: 'white'
                  }}
                >
                  {feature.icon}
                </div>
                <h4 style={{ color: '#fff', fontWeight: '600', marginBottom: '1rem' }}>
                  {feature.title}
                </h4>
                <p style={{ color: '#94a3b8', lineHeight: '1.6', margin: 0 }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          background: 'linear-gradient(135deg, #1e40af 0%, #7c3aed 100%)',
          padding: '5rem 0',
          marginTop: '4rem'
        }}
      >
        <div className="container text-center">
          <h2 style={{ color: '#fff', fontSize: '2.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
            Ready to Compare Your Files?
          </h2>
          <p style={{ color: '#e0e7ff', fontSize: '1.25rem', marginBottom: '2rem' }}>
            Start comparing your files today and experience the difference
          </p>
          <Link
            to="/upload/multiformat"
            className="btn btn-light btn-lg px-5"
            style={{
              borderRadius: '30px',
              fontWeight: '600',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
            }}
          >
            Start Comparing Now
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .feature-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.2);
          border-color: rgba(59, 130, 246, 0.3) !important;
        }
      `}</style>
    </div>
  );
}

export default HomePage;