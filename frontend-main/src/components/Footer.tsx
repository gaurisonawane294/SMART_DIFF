import { Mail, Github, Linkedin } from 'lucide-react';

function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(180deg, #111827 0%, #1f2937 100%)',
      color: '#9ca3af',
      padding: '3rem 0 1.5rem'
    }}>
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 style={{ color: '#fff', fontWeight: '600', marginBottom: '1rem' }}>FileCompare</h5>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
              Advanced file comparison tool for analyzing and comparing multiple file formats with precision and ease.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h5 style={{ color: '#fff', fontWeight: '600', marginBottom: '1rem' }}>Quick Links</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="/" style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}>
                  Home
                </a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="/features" style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}>
                  Upload Files
                </a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="/dashboard" style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}>
                  Dashboard
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h5 style={{ color: '#fff', fontWeight: '600', marginBottom: '1rem' }}>Connect</h5>
            <div className="d-flex gap-3">
              <a
                href="#"
                style={{
                  color: '#9ca3af',
                  transition: 'color 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.05)'
                }}
              >
                <Mail size={20} />
              </a>
              <a
                href="#"
                style={{
                  color: '#9ca3af',
                  transition: 'color 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.05)'
                }}
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                style={{
                  color: '#9ca3af',
                  transition: 'color 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.05)'
                }}
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <hr style={{ borderColor: 'rgba(255, 255, 255, 0.1)', margin: '2rem 0 1rem' }} />

        <div className="text-center">
          <p style={{ margin: 0, fontSize: '0.9rem' }}>
            &copy; {new Date().getFullYear()} FileCompare. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
