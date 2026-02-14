import React from 'react';
import { useNavigate } from 'react-router-dom';

function ConfirmationPage() {
  const navigate = useNavigate();

  const styles = {
    page: {
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f0f4f8 0%, #ffffff 100%)',
      paddingTop: '50px',
      paddingBottom: '4rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    container: {
      maxWidth: '700px',
      width: '100%',
      padding: '0 1.5rem',
      textAlign: 'center',
      animation: 'fadeInUp 0.6s ease-out'
    },
    card: {
      background: '#ffffff',
      padding: '3rem 2.5rem',
      borderRadius: '24px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
      border: '2px solid #e2e8f0'
    },
    successIcon: {
      width: '100px',
      height: '100px',
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 1.5rem',
      fontSize: '3.5rem',
      boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)',
      animation: 'scaleIn 0.5s ease-out'
    },
    title: {
      fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
      fontWeight: 800,
      color: '#1e293b',
      marginBottom: '0.75rem'
    },
    message: {
      fontSize: '1.1rem',
      color: '#64748b',
      marginBottom: '2.5rem',
      fontWeight: 500
    },
    stepsBox: {
      background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
      padding: '2rem',
      borderRadius: '16px',
      marginBottom: '2.5rem',
      border: '2px solid #e2e8f0',
      textAlign: 'left'
    },
    stepsTitle: {
      fontSize: '1.25rem',
      fontWeight: 700,
      color: '#1e293b',
      marginBottom: '1.5rem',
      textAlign: 'center'
    },
    stepsList: {
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    stepItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '1rem',
      marginBottom: '1.25rem',
      fontSize: '0.95rem'
    },
    stepNumber: {
      width: '32px',
      height: '32px',
      background: 'linear-gradient(135deg, #2c5aa0 0%, #4a7bc8 100%)',
      color: '#ffffff',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      fontSize: '0.9rem',
      flexShrink: 0
    },
    stepContent: {
      flex: 1,
      paddingTop: '0.25rem'
    },
    stepTitle: {
      fontWeight: 700,
      color: '#1e293b',
      marginBottom: '0.25rem'
    },
    stepDescription: {
      color: '#64748b'
    },
    buttonGroup: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
      flexWrap: 'wrap'
    },
    secondaryBtn: {
      padding: '0.875rem 1.75rem',
      background: '#ffffff',
      color: '#64748b',
      border: '2px solid #e2e8f0',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    primaryBtn: {
      padding: '0.875rem 1.75rem',
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: '#ffffff',
      border: 'none',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 16px rgba(16, 185, 129, 0.3)'
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.successIcon}>✓</div>
          
          <h1 style={styles.title}>Connection Initiated!</h1>
          <p style={styles.message}>
            Your message has been sent successfully
          </p>

          <div style={styles.stepsBox}>
            <h4 style={styles.stepsTitle}>What happens next?</h4>
            <ul style={styles.stepsList}>
              <li style={styles.stepItem}>
                <div style={styles.stepNumber}>1</div>
                <div style={styles.stepContent}>
                  <div style={styles.stepTitle}>Wait for Response</div>
                  <div style={styles.stepDescription}>The other party will see your message</div>
                </div>
              </li>
              <li style={styles.stepItem}>
                <div style={styles.stepNumber}>2</div>
                <div style={styles.stepContent}>
                  <div style={styles.stepTitle}>Arrange Meeting</div>
                  <div style={styles.stepDescription}>Coordinate a safe, public location</div>
                </div>
              </li>
              <li style={styles.stepItem}>
                <div style={styles.stepNumber}>3</div>
                <div style={styles.stepContent}>
                  <div style={styles.stepTitle}>Verify & Return</div>
                  <div style={styles.stepDescription}>Complete the handoff</div>
                </div>
              </li>
            </ul>
          </div>

          <div style={styles.buttonGroup}>
            <button 
              style={styles.secondaryBtn} 
              onClick={() => navigate('/my-reports')}
              onMouseEnter={(e) => {
                e.target.style.background = '#f8fafc';
                e.target.style.borderColor = '#cbd5e1';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#ffffff';
                e.target.style.borderColor = '#e2e8f0';
              }}
            >
              View My Reports
            </button>
            <button 
              style={styles.primaryBtn} 
              onClick={() => navigate('/')}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 24px rgba(16, 185, 129, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 16px rgba(16, 185, 129, 0.3)';
              }}
            >
              Return Home
            </button>
          </div>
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

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}

export default ConfirmationPage;