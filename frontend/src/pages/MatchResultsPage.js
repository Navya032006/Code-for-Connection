import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';

function MatchResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { matches = [], itemType, itemId } = location.state || {};

  const styles = {
    page: {
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f0f4f8 0%, #ffffff 100%)',
      paddingTop: '30px',
      paddingBottom: '4rem'
    },
    header: {
      textAlign: 'center',
      marginBottom: '3rem',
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
    matchCard: {
      background: '#ffffff',
      border: '2px solid #e2e8f0',
      borderRadius: '20px',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      height: '100%',
      width: '60%',
      margin: '0 auto',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
      animation: 'scaleIn 0.5s ease-out'
      
    },
    imageWrapper: {
      height: '220px',
      overflow: 'hidden',
      background: '#f8fafc',
      position: 'relative'
    },
    matchImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.4s ease'
    },
    cardBody: {
      padding: '1.5rem'
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '1rem'
    },
    itemTitle: {
      fontSize: '1.35rem',
      fontWeight: 700,
      color: '#1e293b',
      margin: 0
    },
    badge: {
      padding: '0.4rem 0.9rem',
      borderRadius: '8px',
      fontSize: '0.8rem',
      fontWeight: 600
    },
    badgeHigh: {
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: '#ffffff'
    },
    badgeMedium: {
      background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      color: '#ffffff'
    },
    badgeLow: {
      background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
      color: '#ffffff'
    },
    detailRow: {
      display: 'flex',
      gap: '0.5rem',
      marginBottom: '0.6rem',
      fontSize: '0.95rem'
    },
    detailLabel: {
      fontWeight: 600,
      color: '#475569',
      minWidth: '70px'
    },
    detailValue: {
      color: '#64748b'
    },
    description: {
      color: '#1e293b',
      fontStyle: 'italic',
      marginTop: '1rem',
      padding: '1rem',
      background: '#f8fafc',
      borderRadius: '12px',
      borderLeft: '3px solid #2c5aa0',
      fontSize: '0.95rem',
      lineHeight: 1.5
    },
    connectBtn: {
      width: '100%',
      padding: '0.875rem',
      background: 'linear-gradient(135deg, #2c5aa0 0%, #4a7bc8 100%)',
      color: '#ffffff',
      border: 'none',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginTop: '1rem',
      boxShadow: '0 4px 12px rgba(44, 90, 160, 0.25)'
    },
    emptyState: {
      textAlign: 'center',
      padding: '4rem 2rem',
      animation: 'fadeInUp 0.6s ease-out'
    },
    emptyIcon: {
      fontSize: '5rem',
      marginBottom: '1.5rem',
      opacity: 0.6
    },
    emptyTitle: {
      fontSize: '1.75rem',
      fontWeight: 700,
      color: '#1e293b',
      marginBottom: '1rem'
    },
    emptyText: {
      color: '#64748b',
      fontSize: '1.1rem',
      marginBottom: '2rem',
      maxWidth: '500px',
      margin: '0 auto 2rem'
    },
    homeBtn: {
      padding: '0.875rem 2rem',
      background: 'linear-gradient(135deg, #2c5aa0 0%, #4a7bc8 100%)',
      color: '#ffffff',
      border: 'none',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 12px rgba(44, 90, 160, 0.25)'
    },
    infoBox: {
      textAlign: 'center',
      marginTop: '3rem',
      padding: '1.5rem',
      background: 'rgba(44, 90, 160, 0.05)',
      borderRadius: '16px',
      border: '1px solid rgba(44, 90, 160, 0.1)'
    },
    infoText: {
      color: '#64748b',
      margin: 0,
      fontSize: '0.95rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem'
    }
  };

  const getMatchBadge = (score) => {
    if (score >= 80) return <span style={{...styles.badge, ...styles.badgeHigh}}>High Match ({score}%)</span>;
    if (score >= 60) return <span style={{...styles.badge, ...styles.badgeMedium}}>Medium Match ({score}%)</span>;
    return <span style={{...styles.badge, ...styles.badgeLow}}>Low Match ({score}%)</span>;
  };

  return (
    <div style={styles.page}>
      <Container>
        <div style={styles.header}>
          <h1 style={styles.title}>Potential Matches</h1>
          <p style={styles.subtitle}>
            {matches.length > 0 
              ? `Found ${matches.length} potential ${matches.length === 1 ? 'match' : 'matches'}`
              : 'No matches found yet'
            }
          </p>
        </div>

        {matches.length > 0 ? (
          <>
            <Row>
              {matches.map((match, index) => (
                <Col xs={12} md={6} lg={4} key={index} className="mb-4">
                  <div
                    style={{
                      ...styles.matchCard,
                      animationDelay: `${index * 0.1}s`
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-6px)';
                      e.currentTarget.style.boxShadow = '0 16px 48px rgba(44, 90, 160, 0.15)';
                      e.currentTarget.style.borderColor = '#2c5aa0';
                      const img = e.currentTarget.querySelector('img');
                      if (img) img.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      const img = e.currentTarget.querySelector('img');
                      if (img) img.style.transform = 'scale(1)';
                    }}
                  >
                    <div style={styles.imageWrapper}>
                      <img 
                        src={match.image ? `data:image/jpeg;base64,${match.image}` : 'https://via.placeholder.com/400x300'}
                        alt={match.item_type} 
                        style={styles.matchImage} 
                      />
                    </div>
                    
                    <div style={styles.cardBody}>
                      <div style={styles.cardHeader}>
                        <h3 style={styles.itemTitle}>{match.item_type}</h3>
                        {getMatchBadge(match.match_score)}
                      </div>

                      <div>
                        <div style={styles.detailRow}>
                          <span style={styles.detailLabel}>Color:</span>
                          <span style={styles.detailValue}>{match.color}</span>
                        </div>
                        <div style={styles.detailRow}>
                          <span style={styles.detailLabel}>Location:</span>
                          <span style={styles.detailValue}>{match.location}</span>
                        </div>
                        <div style={styles.detailRow}>
                          <span style={styles.detailLabel}>Date:</span>
                          <span style={styles.detailValue}>
                            {match.date_lost || match.date_found}
                          </span>
                        </div>
                      </div>

                      <div style={styles.description}>
                        {match.description}
                      </div>

                      <button
                        style={styles.connectBtn}
                        onClick={() => navigate(`/connection/${match.id}`, {
                          state: { itemType, itemId, matchId: match.id }
                        })}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'translateY(-2px)';
                          e.target.style.boxShadow = '0 8px 24px rgba(44, 90, 160, 0.35)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = '0 4px 12px rgba(44, 90, 160, 0.25)';
                        }}
                      >
                        Connect Securely
                      </button>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>

            <div style={styles.infoBox}>
              <p style={styles.infoText}>
                <span>💡</span>
                <span>Matches are based on item type, color, location, and date similarity</span>
              </p>
            </div>
          </>
        ) : (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🔍</div>
            <h3 style={styles.emptyTitle}>No matches yet</h3>
            <p style={styles.emptyText}>
              We'll notify you when potential matches appear. Check back later!
            </p>
            <button 
              style={styles.homeBtn} 
              onClick={() => navigate('/')}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 24px rgba(44, 90, 160, 0.35)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(44, 90, 160, 0.25)';
              }}
            >
              Return Home
            </button>
          </div>
        )}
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

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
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

export default MatchResultsPage;