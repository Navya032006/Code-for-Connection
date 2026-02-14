import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';

function HomePage() {
  const styles = {
    homePage: {
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f0f4f8 0%, #ffffff 100%)',
      paddingTop: '120px',
      paddingBottom: '4rem'
    },
    heroSection: {
      textAlign: 'center',
      marginTop: '-90px',
      marginBottom: '3rem',
      animation: 'fadeInUp 0.8s ease-out'
    },
    heroTitle: {
      fontSize: 'clamp(1.75rem, 5vw, 2.75rem)',
      fontWeight: 800,
      background: 'linear-gradient(135deg, #1e293b 0%, #2c5aa0 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '1rem',
      lineHeight: 1.3,
      letterSpacing: '-0.5px'
    },
    heroSubtitle: {
      fontSize: 'clamp(1rem, 2vw, 1.25rem)',
      color: '#64748b',
      maxWidth: '600px',
      margin: '0 auto',
      fontWeight: 500,
      lineHeight: 1.6
    },
    cardsRow: {
      marginBottom: '3rem',
      display: 'flex',
      gap: '2rem',
      justifyContent: 'center',
      flexWrap: 'wrap'
    },
    cardCol: {
      flex: '1 1 400px',
      maxWidth: '500px',
      minWidth: '280px'
    },
    actionCard: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#ffffff',
      border: '2px solid #e2e8f0',
      borderRadius: '20px',
      padding: '2.5rem 2rem',
      textDecoration: 'none',
      color: '#1e293b',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden',
      height: '100%',
      minHeight: '280px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)'
    },
    cardGlow: {
      position: 'absolute',
      top: '-50%',
      left: '-50%',
      width: '200%',
      height: '200%',
      background: 'radial-gradient(circle, rgba(44, 90, 160, 0.08) 0%, transparent 70%)',
      opacity: 0,
      transition: 'opacity 0.4s ease'
    },
    cardContent: {
      position: 'relative',
      zIndex: 1,
      textAlign: 'center',
      width: '100%'
    },
    cardIconWrapper: {
      width: '80px',
      height: '80px',
      background: 'linear-gradient(135deg, #2c5aa0 0%, #4a7bc8 100%)',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 1.5rem',
      boxShadow: '0 8px 24px rgba(44, 90, 160, 0.2)',
      transition: 'transform 0.3s ease'
    },
    cardIcon: {
      fontSize: '2.5rem'
    },
    cardTitle: {
      fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)',
      fontWeight: 700,
      marginBottom: '0.75rem',
      color: '#1e293b'
    },
    cardDescription: {
      fontSize: '1rem',
      color: '#64748b',
      marginBottom: '1.25rem',
      lineHeight: 1.5,
      maxWidth: '280px',
      margin: '0 auto 1.25rem'
    },
    cardButton: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.75rem 1.75rem',
      background: 'linear-gradient(135deg, #2c5aa0 0%, #4a7bc8 100%)',
      color: '#ffffff',
      borderRadius: '12px',
      fontWeight: 600,
      fontSize: '0.95rem',
      border: 'none',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 12px rgba(44, 90, 160, 0.25)'
    },
    arrow: {
      fontSize: '1.1rem',
      transition: 'transform 0.3s ease'
    },
    trustSection: {
      background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
      borderRadius: '20px',
      marginTop: '8rem',
      padding: '2rem 1.5rem',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
      border: '1px solid #e2e8f0'
    },
    trustGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '1.5rem',
      maxWidth: '800px',
      margin: '0 auto'
    },
    trustItem: {
      textAlign: 'center',
      padding: '0.5rem'
    },
    trustIconWrapper: {
      width: '60px',
      height: '60px',
      background: 'linear-gradient(135deg, #f0f4f8 0%, #e2e8f0 100%)',
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 0.75rem',
      transition: 'transform 0.3s ease'
    },
    trustIcon: {
      fontSize: '1.75rem'
    },
    trustText: {
      color: '#475569',
      fontSize: '0.95rem',
      fontWeight: 600,
      margin: 0
    }
  };

  const handleCardEnter = (e) => {
    const card = e.currentTarget;
    const glow = card.querySelector('.card-glow');
    const iconWrapper = card.querySelector('.icon-wrapper');
    const arrow = card.querySelector('.arrow');
    
    card.style.transform = 'translateY(-6px)';
    card.style.boxShadow = '0 16px 48px rgba(44, 90, 160, 0.18)';
    card.style.borderColor = '#2c5aa0';
    if (glow) glow.style.opacity = '1';
    if (iconWrapper) iconWrapper.style.transform = 'scale(1.08)';
    if (arrow) arrow.style.transform = 'translateX(4px)';
  };

  const handleCardLeave = (e) => {
    const card = e.currentTarget;
    const glow = card.querySelector('.card-glow');
    const iconWrapper = card.querySelector('.icon-wrapper');
    const arrow = card.querySelector('.arrow');
    
    card.style.transform = 'translateY(0)';
    card.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
    card.style.borderColor = '#e2e8f0';
    if (glow) glow.style.opacity = '0';
    if (iconWrapper) iconWrapper.style.transform = 'scale(1)';
    if (arrow) arrow.style.transform = 'translateX(0)';
  };

  const handleTrustHover = (e, isEnter) => {
    const wrapper = e.currentTarget.querySelector('.trust-icon-wrapper');
    if (wrapper) {
      wrapper.style.transform = isEnter ? 'scale(1.1)' : 'scale(1)';
    }
  };

  return (
    <div style={styles.homePage}>
      <Container>
        {/* Hero Section */}
        <div style={styles.heroSection}>
          <h1 style={styles.heroTitle}>
            Helping people reconnect with their lost belongings
          </h1>
          <p style={styles.heroSubtitle}>
            A simple, trusted way to report and find items
          </p>
        </div>

        {/* Action Cards - Side by Side using Flexbox */}
        <div style={styles.cardsRow}>
          <div style={styles.cardCol}>
            <Link
              to="/lost-item"
              style={styles.actionCard}
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
            >
              <div className="card-glow" style={styles.cardGlow}></div>
              <div style={styles.cardContent}>
                <div className="icon-wrapper" style={styles.cardIconWrapper}>
                  <span style={styles.cardIcon}>📍</span>
                </div>
                <h2 style={styles.cardTitle}>I Lost an Item</h2>
                <p style={styles.cardDescription}>
                  Report what you've lost and we'll help you find matches
                </p>
                <div style={styles.cardButton}>
                  <span>Get Started</span>
                  <span className="arrow" style={styles.arrow}>→</span>
                </div>
              </div>
            </Link>
          </div>

          <div style={styles.cardCol}>
            <Link
              to="/found-item"
              style={styles.actionCard}
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
            >
              <div className="card-glow" style={styles.cardGlow}></div>
              <div style={styles.cardContent}>
                <div className="icon-wrapper" style={styles.cardIconWrapper}>
                  <span style={styles.cardIcon}>✨</span>
                </div>
                <h2 style={styles.cardTitle}>I Found an Item</h2>
                <p style={styles.cardDescription}>
                  Help someone get their belonging back safely
                </p>
                <div style={styles.cardButton}>
                  <span>Get Started</span>
                  <span className="arrow" style={styles.arrow}>→</span>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Trust Section */}
        <div style={styles.trustSection}>
          <div style={styles.trustGrid}>
            <div 
              style={styles.trustItem}
              onMouseEnter={(e) => handleTrustHover(e, true)}
              onMouseLeave={(e) => handleTrustHover(e, false)}
            >
              <div className="trust-icon-wrapper" style={styles.trustIconWrapper}>
                <span style={styles.trustIcon}>🔒</span>
              </div>
              <p style={styles.trustText}>Secure & Private</p>
            </div>
            
            <div 
              style={styles.trustItem}
              onMouseEnter={(e) => handleTrustHover(e, true)}
              onMouseLeave={(e) => handleTrustHover(e, false)}
            >
              <div className="trust-icon-wrapper" style={styles.trustIconWrapper}>
                <span style={styles.trustIcon}>🤝</span>
              </div>
              <p style={styles.trustText}>Community Driven</p>
            </div>
            
            <div 
              style={styles.trustItem}
              onMouseEnter={(e) => handleTrustHover(e, true)}
              onMouseLeave={(e) => handleTrustHover(e, false)}
            >
              <div className="trust-icon-wrapper" style={styles.trustIconWrapper}>
                <span style={styles.trustIcon}>⚡</span>
              </div>
              <p style={styles.trustText}>Fast Matching</p>
            </div>
          </div>
        </div>
      </Container>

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

        @media (max-width: 768px) {
          /* Stack cards vertically on mobile */
        }
      `}</style>
    </div>
  );
}

export default HomePage;