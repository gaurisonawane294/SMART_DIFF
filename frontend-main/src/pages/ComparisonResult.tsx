import { useState } from 'react';
import { Link , useLocation } from 'react-router-dom'; //add useLocation new change7/4
import { Download, Eye, FileText, AlertCircle, CheckCircle2 } from 'lucide-react';

function ComparisonResult() {
  const [activeTab, setActiveTab] = useState('text');
  const { state } = useLocation(); //new line 7/4
//   const location = useLocation();  //new change 9/4
//   const diffData = (location.state as any)?.diff || [];
//   const dynamicSimilarity =
//     (location.state as any)?.similarity || 0;

// const language1 = (location.state as any)?.language1 || "File 1";
// const language2 = (location.state as any)?.language2 || "File 2";

//   const comparisonData = {
//     text: {
//       file1: `This is the content of the first file.
// It contains some important information.
// This line is unique to file 1.
// Both files share this content.
// Final line of file 1.`,
//       file2: `This is the content of the second file.
// It contains some important information.
// This line is unique to file 2.
// Both files share this content.
// Final line of file 2.`,
//       differences: 5,
//       similarity: 85
//     },
//     pdf: {
//       differences: 12,
//       similarity: 78
//     },
//     excel: {
//       differences: 8,
//       similarity: 92
//     }
//   };
//new change for above comment comparisonData section 7/4
  const resultText = state?.result || "No comparison result available";
  const txtDownload = state?.txt_download;
  const pdfDownload = state?.pdf_download;

  /* temporary UI values */
  // const similarity = 90;
  // const differences = resultText.split("\n").length;
//new change 8/4
const diffMatch =
  resultText.match(/Changed Regions Detected:\s*(\d+)/i) ||
  resultText.match(/Differences Found:\s*(\d+)/i);

const differences = diffMatch
  ? parseInt(diffMatch[1])
  : resultText
      .split("\n")
      .filter((line) => line.trim().startsWith("-")).length;

const similarityMatch = resultText.match(
  /Similarity Score:\s*(\d+(\.\d+)?)%/i
);

const similarity = similarityMatch
  ? parseFloat(similarityMatch[1])
  : differences === 0
  ? 100
  : Math.max(50, 100 - differences * 5);
  // new change end 8/4

  const highlightDifferences = (text: string, isFile1: boolean) => {
    const lines = text.split('\n');
    return lines.map((line, index) => {
      const isDifferent =
        (isFile1 && line.includes('file 1')) || (!isFile1 && line.includes('file 2'));
      return (
        <div
          key={index}
          style={{
            padding: '0.5rem 1rem',
            background: isDifferent
              ? isFile1
                ? 'rgba(239, 68, 68, 0.1)'
                : 'rgba(34, 197, 94, 0.1)'
              : 'transparent',
            borderLeft: isDifferent ? `3px solid ${isFile1 ? '#ef4444' : '#22c55e'}` : 'none',
            marginBottom: '0.25rem',
            borderRadius: '4px'
          }}
        >
          <span style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>{line}</span>
        </div>
      );
    });
  };
  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="container py-5">
        <div className="mb-4">
          <Link
            // to="/upload/:type"
            to = "/features"
            style={{
              color: '#3b82f6',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontWeight: '500'
            }}
          >
            ← Back to Upload
          </Link>
        </div>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '2rem',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            marginBottom: '2rem'
          }}
        >
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 style={{ color: '#fff', fontWeight: '700', margin: 0 }}>Comparison Results</h2>
            <div className="d-flex gap-2">
              <button
                className="btn btn-sm"
                style={{
                  background: 'rgba(59, 130, 246, 0.1)',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  color: '#3b82f6',
                  borderRadius: '10px',
                  padding: '0.5rem 1rem',
                  fontWeight: '500'
                }}
              >
                <Eye size={18} style={{ marginRight: '0.5rem' }} />
                View Details
              </button>
              <a href={pdfDownload} target="_blank" rel="noreferrer">
                <button
                  className="btn btn-sm"
                  style={{
                    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                    border: 'none',
                    color: 'white',
                    borderRadius: '10px',
                    padding: '0.5rem 1rem',
                    fontWeight: '500'
                  }}
                >
                  <Download size={18} style={{ marginRight: '0.5rem' }} />
                  Download PDF
                </button>
              </a>
              <a href={txtDownload} target="_blank" rel="noreferrer">
                <button
                  className="btn btn-sm"
                  style={{
                    background: 'rgba(59, 130, 246, 0.1)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    color: '#3b82f6',
                    borderRadius: '10px',
                    padding: '0.5rem 1rem',
                    fontWeight: '500'
                  }}
                >
                  <Download size={18} style={{ marginRight: '0.5rem' }} />
                  Download TXT
                </button>
              </a>
            </div>
          </div>

          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div
                style={{
                  background: 'rgba(59, 130, 246, 0.1)',
                  borderRadius: '15px',
                  padding: '1.5rem',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  textAlign: 'center'
                }}
              >
                <FileText size={32} style={{ color: '#3b82f6', marginBottom: '1rem' }} />
                <h3 style={{ color: '#fff', fontSize: '2rem', fontWeight: '700', margin: 0 }}>
                  {similarity}%
                </h3>
                <p style={{ color: '#020203', margin: 0, marginTop: '0.5rem' }}>Similarity Score</p>
              </div>
            </div>
            <div className="col-md-4">
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  borderRadius: '15px',
                  padding: '1.5rem',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  textAlign: 'center'
                }}
              >
                <AlertCircle size={32} style={{ color: '#ef4444', marginBottom: '1rem' }} />
                <h3 style={{ color: '#fff', fontSize: '2rem', fontWeight: '700', margin: 0 }}>
                  {differences}
                </h3>
                <p style={{ color: '#94a3b8', margin: 0, marginTop: '0.5rem' }}>Differences Found</p>
              </div>
            </div>
            <div className="col-md-4">
              <div
                style={{
                  background: 'rgba(34, 197, 94, 0.1)',
                  borderRadius: '15px',
                  padding: '1.5rem',
                  border: '1px solid rgba(34, 197, 94, 0.2)',
                  textAlign: 'center'
                }}
              >
                <CheckCircle2 size={32} style={{ color: '#22c55e', marginBottom: '1rem' }} />
                <h3 style={{ color: '#fff', fontSize: '2rem', fontWeight: '700', margin: 0 }}>2</h3>
                <p style={{ color: '#94a3b8', margin: 0, marginTop: '0.5rem' }}>Files Compared</p>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <div className="d-flex gap-2 mb-3">
              {[
                { id: 'text', label: 'Text Files' },
                { id: 'pdf', label: 'PDF Files' },
                { id: 'excel', label: 'Excel Files' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    background:
                      activeTab === tab.id
                        ? 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)'
                        : 'rgba(255, 255, 255, 0.05)',
                    border: 'none',
                    color: activeTab === tab.id ? 'white' : '#94a3b8',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '10px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* {activeTab === 'text' && (
              <div className="row g-3">
                <div className="col-md-6">
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: '12px',
                      padding: '1.5rem',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      height: '100%'
                    }}
                  >
                    <h5
                      style={{
                        color: '#fff',
                        fontWeight: '600',
                        marginBottom: '1rem',
                        paddingBottom: '1rem',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      File 1: document_v1.txt
                    </h5>
                    <div style={{ fontFamily: 'monospace', fontSize: '0.9rem' }}>
                      {highlightDifferences(comparisonData.text.file1, true)}
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: '12px',
                      padding: '1.5rem',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      height: '100%'
                    }}
                  >
                    <h5
                      style={{
                        color: '#fff',
                        fontWeight: '600',
                        marginBottom: '1rem',
                        paddingBottom: '1rem',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      File 2: document_v2.txt
                    </h5>
                    <div style={{ fontFamily: 'monospace', fontSize: '0.9rem' }}>
                      {highlightDifferences(comparisonData.text.file2, false)}
                    </div>
                  </div>
                </div>
              </div>
            )} */}

            {/* new change 7/4 */}
            {activeTab === 'text' && (
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <h5
                  style={{
                    color: '#fff',
                    fontWeight: '600',
                    marginBottom: '1rem'
                  }}
                >
                  SmartDiff Comparison Output
                </h5>
                  
                <pre
                  style={{
                    color: '#cbd5e1',
                    whiteSpace: 'pre-wrap',
                    lineHeight: 1.8,
                    fontSize: '0.95rem',
                    fontFamily: 'monospace'
                  }}
                >
                  {resultText}
                </pre>
              </div>
            )}

            
            {activeTab !== 'text' && (
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  padding: '3rem',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  textAlign: 'center'
                }}
              >
                <FileText size={64} style={{ color: '#3b82f6', marginBottom: '1rem' }} />
                <h4 style={{ color: '#fff', fontWeight: '600', marginBottom: '0.5rem' }}>
                  {activeTab === 'pdf' ? 'PDF' : 'Excel'} Comparison
                </h4>
                <p style={{ color: '#94a3b8' }}>
                  Detailed comparison view for {activeTab === 'pdf' ? 'PDF' : 'Excel'} files
                </p>
              </div>
            )}
          </div>

          <div
            style={{
              background: 'rgba(59, 130, 246, 0.05)',
              borderRadius: '12px',
              padding: '1.5rem',
              border: '1px solid rgba(59, 130, 246, 0.1)'
            }}
          >
            <h5 style={{ color: '#fff', fontWeight: '600', marginBottom: '1rem' }}>
              Comparison Legend
            </h5>
            <div className="d-flex gap-4 flex-wrap">
              <div className="d-flex align-items-center gap-2">
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    background: 'rgba(239, 68, 68, 0.3)',
                    borderRadius: '4px',
                    border: '2px solid #ef4444'
                  }}
                />
                <span style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Unique to File 1</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    background: 'rgba(34, 197, 94, 0.3)',
                    borderRadius: '4px',
                    border: '2px solid #22c55e'
                  }}
                />
                <span style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Unique to File 2</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    background: 'transparent',
                    borderRadius: '4px',
                    border: '2px solid rgba(255, 255, 255, 0.2)'
                  }}
                />
                <span style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Identical Content</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link
            to="/dashboard"
            className="btn btn-lg px-5"
            style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              border: 'none',
              borderRadius: '30px',
              fontWeight: '600',
              color: 'white',
              boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)',
              textDecoration: 'none',
              display: 'inline-block'
            }}
          >
            View Summary Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ComparisonResult;
