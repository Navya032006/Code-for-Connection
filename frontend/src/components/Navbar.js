import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';

function Navbar() {
  const styles = {
    navbar: {
      background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
      borderBottom: '1px solid rgba(44, 90, 160, 0.1)',
      padding: '1.25rem 0',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      backdropFilter: 'blur(10px)',
      boxShadow: '0 2px 20px rgba(0, 0, 0, 0.04)'
    },
    container: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1.5rem'
    },
    brand: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      textDecoration: 'none',
      transition: 'transform 0.3s ease'
    },
    brandIcon: {
      fontSize: '2.25rem',
      filter: 'drop-shadow(0 2px 4px rgba(44, 90, 160, 0.2))'
    },
    brandText: {
      fontSize: '1.5rem',
      fontWeight: 700,
      background: 'linear-gradient(135deg, #2c5aa0 0%, #4a7bc8 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      letterSpacing: '-0.5px'
    },
    navLink: {
      color: '#4b5563',
      textDecoration: 'none',
      fontWeight: 600,
      padding: '0.75rem 1.5rem',
      borderRadius: '12px',
      background: 'rgba(44, 90, 160, 0.05)',
      border: '2px solid transparent',
      transition: 'all 0.3s ease',
      fontSize: '1rem'
    }
  };

  return (
    <nav style={styles.navbar}>
      <Container style={styles.container}>
        <Link 
          to="/" 
          style={styles.brand}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          <span style={styles.brandIcon}>🧭</span>
          <span style={styles.brandText}>Lost & Found</span>
        </Link>
        
        <Link 
          to="/my-reports" 
          style={styles.navLink}
          onMouseEnter={(e) => {
            e.target.style.background = '#2c5aa0';
            e.target.style.color = '#ffffff';
            e.target.style.borderColor = '#2c5aa0';
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 4px 12px rgba(44, 90, 160, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(44, 90, 160, 0.05)';
            e.target.style.color = '#4b5563';
            e.target.style.borderColor = 'transparent';
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          My Reports
        </Link>
      </Container>
    </nav>
  );
}

export default Navbar;