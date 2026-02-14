import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
// eslint-disable-next-line
import { Container, Alert } from 'react-bootstrap';
import axios from 'axios';

function ConnectionPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { itemType, itemId, matchId } = location.state || {};
  
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const styles = {
    page: {
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f0f4f8 0%, #ffffff 100%)',
      paddingTop: '30px',
      paddingBottom: '4rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    container: {
      maxWidth: '700px',
      width: '100%',
      margin: '0 auto',
      padding: '0 1.5rem'
    },
    header: {
      textAlign: 'center',
      marginBottom: '2.5rem',
      animation: 'fadeInUp 0.6s ease-out'
    },
    title: {
      fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
      fontWeight: 800,
      background: 'linear-gradient(135deg, #1e293b 0%, #2c5aa0 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '0.75rem'
    },
    subtitle: {
      fontSize: '1.1rem',
      color: '#64748b',
      fontWeight: 500
    },
    formCard: {
      background: '#ffffff',
      padding: '2.5rem',
      borderRadius: '24px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
      border: '2px solid #e2e8f0',
      animation: 'fadeInUp 0.7s ease-out'
    },
    privacyBox: {
      background: 'linear-gradient(135deg, #e3f2fd 0%, #f0f7ff 100%)',
      padding: '1.75rem',
      borderRadius: '16px',
      marginBottom: '2rem',
      border: '2px solid #2196f3',
      boxShadow: '0 4px 12px rgba(33, 150, 243, 0.1)'
    },
    privacyTitle: {
      fontSize: '1.1rem',
      fontWeight: 700,
      color: '#1e293b',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    privacyList: {
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    privacyItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      color: '#475569',
      fontSize: '0.95rem',
      marginBottom: '0.75rem',
      fontWeight: 500
    },
    checkIcon: {
      color: '#10b981',
      fontSize: '1.2rem',
      fontWeight: 'bold'
    },
    formGroup: {
      marginBottom: '1.5rem'
    },
    label: {
      fontWeight: 600,
      color: '#1e293b',
      marginBottom: '0.5rem',
      fontSize: '0.95rem',
      display: 'block'
    },
    textarea: {
      width: '100%',
      padding: '0.875rem 1rem',
      border: '2px solid #e2e8f0',
      borderRadius: '12px',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      outline: 'none',
      resize: 'vertical',
      minHeight: '150px',
      fontFamily: 'inherit',
      boxSizing: 'border-box'
    },
    buttonGroup: {
      display: 'flex',
      gap: '1rem',
      marginTop: '1.5rem'
    },
    backBtn: {
      flex: '0 0 auto',
      padding: '0.875rem 1.5rem',
      background: '#ffffff',
      color: '#64748b',
      border: '2px solid #e2e8f0',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    submitBtn: {
      flex: '1',
      padding: '0.875rem',
      background: 'linear-gradient(135deg, #2c5aa0 0%, #4a7bc8 100%)',
      color: '#ffffff',
      border: 'none',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 16px rgba(44, 90, 160, 0.3)'
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axios.post('http://localhost:5000/api/connection/initiate', {
        item_type: itemType,
        item_id: itemId,
        match_id: matchId,
        message: message
      });
      navigate('/confirmation', { state: { itemType, itemId } });
    } catch (err) {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>Secure Connection</h1>
          <p style={styles.subtitle}>Send a message to connect safely</p>
        </div>

        <div style={styles.formCard}>
          <div style={styles.privacyBox}>
            <h5 style={styles.privacyTitle}>
              <span>🔒</span>
              <span>Privacy & Safety</span>
            </h5>
            <ul style={styles.privacyList}>
              <li style={styles.privacyItem}>
                <span style={styles.checkIcon}>✓</span>
                <span>Your personal details are never shared</span>
              </li>
              <li style={styles.privacyItem}>
                <span style={styles.checkIcon}>✓</span>
                <span>All communication is secure</span>
              </li>
              <li style={styles.privacyItem}>
                <span style={styles.checkIcon}>✓</span>
                <span>Meet in public places</span>
              </li>
            </ul>
          </div>

          {error && (
            <Alert variant="danger" style={{ borderRadius: '12px', marginBottom: '1.5rem' }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Your Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi, I believe this is my item. Can we arrange to verify?"
                required
                style={styles.textarea}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2c5aa0';
                  e.target.style.boxShadow = '0 0 0 3px rgba(44, 90, 160, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            <div style={styles.buttonGroup}>
              <button
                type="button"
                onClick={() => navigate(-1)}
                style={styles.backBtn}
                onMouseEnter={(e) => {
                  e.target.style.background = '#f8fafc';
                  e.target.style.borderColor = '#cbd5e1';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#ffffff';
                  e.target.style.borderColor = '#e2e8f0';
                }}
              >
                Go Back
              </button>
              <button
                type="submit"
                disabled={loading}
                style={{
                  ...styles.submitBtn,
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 24px rgba(44, 90, 160, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 16px rgba(44, 90, 160, 0.3)';
                }}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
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
      `}</style>
    </div>
  );
}

export default ConnectionPage;