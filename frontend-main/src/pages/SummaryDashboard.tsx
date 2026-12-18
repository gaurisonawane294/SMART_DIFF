import { Link } from 'react-router-dom';
import {
  Download,
  FileText,
  TrendingUp,
  Clock,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';

function SummaryDashboard() {
  const comparisonHistory = [
    { id: 1, files: 'report_v1.pdf vs report_v2.pdf', date: '2024-01-15', similarity: 92 },
    { id: 2, files: 'data.xlsx vs data_new.xlsx', date: '2024-01-14', similarity: 78 },
    { id: 3, files: 'image1.png vs image2.png', date: '2024-01-13', similarity: 85 },
    { id: 4, files: 'doc1.txt vs doc2.txt', date: '2024-01-12', similarity: 95 }
  ];

  const stats = [
    {
      icon: <FileText size={28} />,
      label: 'Total Comparisons',
      value: '24',
      color: '#3b82f6',
      bgColor: 'rgba(59, 130, 246, 0.1)'
    },
    {
      icon: <TrendingUp size={28} />,
      label: 'Avg Similarity',
      value: '87%',
      color: '#22c55e',
      bgColor: 'rgba(34, 197, 94, 0.1)'
    },
    {
      icon: <Clock size={28} />,
      label: 'This Week',
      value: '8',
      color: '#f59e0b',
      bgColor: 'rgba(245, 158, 11, 0.1)'
    },
    {
      icon: <Activity size={28} />,
      label: 'Success Rate',
      value: '98%',
      color: '#8b5cf6',
      bgColor: 'rgba(139, 92, 246, 0.1)'
    }
  ];

  const fileTypeData = [
    { type: 'PDF', count: 10, color: '#3b82f6', percentage: 42 },
    { type: 'Excel', count: 7, color: '#22c55e', percentage: 29 },
    { type: 'Images', count: 5, color: '#f59e0b', percentage: 21 },
    { type: 'Text', count: 2, color: '#8b5cf6', percentage: 8 }
  ];

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="container py-5">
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
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
            <div>
              <h2 style={{ color: '#fff', fontWeight: '700', margin: 0, marginBottom: '0.5rem' }}>
                Summary Dashboard
              </h2>
              <p style={{ color: '#94a3b8', margin: 0 }}>
                Overview of your file comparison activities
              </p>
            </div>
            <button
              className="btn"
              style={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                border: 'none',
                color: 'white',
                borderRadius: '12px',
                padding: '0.75rem 1.5rem',
                fontWeight: '600'
              }}
            >
              <Download size={18} style={{ marginRight: '0.5rem' }} />
              Export Report
            </button>
          </div>

          <div className="row g-3 mb-4">
            {stats.map((stat, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <div
                  style={{
                    background: stat.bgColor,
                    borderRadius: '15px',
                    padding: '1.5rem',
                    border: `1px solid ${stat.color}30`,
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  className="stat-card"
                >
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div
                      style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '12px',
                        background: stat.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white'
                      }}
                    >
                      {stat.icon}
                    </div>
                  </div>
                  <h3
                    style={{
                      color: '#fff',
                      fontSize: '2rem',
                      fontWeight: '700',
                      marginBottom: '0.5rem'
                    }}
                  >
                    {stat.value}
                  </h3>
                  <p style={{ color: '#94a3b8', margin: 0, fontSize: '0.9rem' }}>{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="row g-4 mb-4">
          <div className="col-lg-6">
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                padding: '2rem',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                height: '100%'
              }}
            >
              <div className="d-flex align-items-center gap-2 mb-4">
                <BarChart3 size={24} style={{ color: '#3b82f6' }} />
                <h4 style={{ color: '#fff', fontWeight: '600', margin: 0 }}>
                  File Type Distribution
                </h4>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                {fileTypeData.map((item, index) => (
                  <div key={index} style={{ marginBottom: '1.5rem' }}>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div className="d-flex align-items-center gap-2">
                        <div
                          style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            background: item.color
                          }}
                        />
                        <span style={{ color: '#cbd5e1', fontWeight: '500' }}>{item.type}</span>
                      </div>
                      <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
                        {item.count} files ({item.percentage}%)
                      </span>
                    </div>
                    <div
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: '10px',
                        height: '10px',
                        overflow: 'hidden'
                      }}
                    >
                      <div
                        style={{
                          background: item.color,
                          height: '100%',
                          width: `${item.percentage}%`,
                          borderRadius: '10px',
                          transition: 'width 0.5s ease'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: 'rgba(59, 130, 246, 0.05)',
                  borderRadius: '12px',
                  padding: '1rem',
                  border: '1px solid rgba(59, 130, 246, 0.1)',
                  textAlign: 'center'
                }}
              >
                <PieChart size={40} style={{ color: '#3b82f6', marginBottom: '0.5rem' }} />
                <p style={{ color: '#94a3b8', margin: 0, fontSize: '0.9rem' }}>
                  Total files analyzed: 24
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                padding: '2rem',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                height: '100%'
              }}
            >
              <div className="d-flex align-items-center gap-2 mb-4">
                <Activity size={24} style={{ color: '#3b82f6' }} />
                <h4 style={{ color: '#fff', fontWeight: '600', margin: 0 }}>Recent Activity</h4>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {comparisonHistory.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: '12px',
                      padding: '1rem 1.5rem',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer'
                    }}
                    className="activity-item"
                  >
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div style={{ flex: 1 }}>
                        <h6
                          style={{
                            color: '#fff',
                            fontWeight: '500',
                            marginBottom: '0.5rem',
                            fontSize: '0.95rem'
                          }}
                        >
                          {item.files}
                        </h6>
                        <p style={{ color: '#64748b', margin: 0, fontSize: '0.85rem' }}>
                          {item.date}
                        </p>
                      </div>
                      <div
                        style={{
                          background:
                            item.similarity >= 90
                              ? 'rgba(34, 197, 94, 0.1)'
                              : item.similarity >= 80
                              ? 'rgba(245, 158, 11, 0.1)'
                              : 'rgba(239, 68, 68, 0.1)',
                          color:
                            item.similarity >= 90
                              ? '#22c55e'
                              : item.similarity >= 80
                              ? '#f59e0b'
                              : '#ef4444',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '20px',
                          fontSize: '0.85rem',
                          fontWeight: '600'
                        }}
                      >
                        {item.similarity}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '2rem',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}
        >
          <h4 style={{ color: '#fff', fontWeight: '600', marginBottom: '1.5rem' }}>
            Quick Actions
          </h4>
          <div className="d-flex gap-3 flex-wrap">
            <Link
              to="/upload"
              className="btn"
              style={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                border: 'none',
                color: 'white',
                borderRadius: '12px',
                padding: '0.75rem 1.5rem',
                fontWeight: '600',
                textDecoration: 'none'
              }}
            >
              New Comparison
            </Link>
            <button
              className="btn"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#cbd5e1',
                borderRadius: '12px',
                padding: '0.75rem 1.5rem',
                fontWeight: '600'
              }}
            >
              View All History
            </button>
            <button
              className="btn"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#cbd5e1',
                borderRadius: '12px',
                padding: '0.75rem 1.5rem',
                fontWeight: '600'
              }}
            >
              Export Data
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
        }

        .activity-item:hover {
          background: rgba(255, 255, 255, 0.08) !important;
          border-color: rgba(59, 130, 246, 0.3) !important;
        }
      `}</style>
    </div>
  );
}

export default SummaryDashboard;
