import React, { useState, useEffect } from "react";
// eslint-disable-next-line
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Button,
  Spinner,
} from "react-bootstrap";
import axios from "axios";

function MyReportsPage() {
  const [activeTab, setActiveTab] = useState("lost");
  const [lostReports, setLostReports] = useState([]);
  const [foundReports, setFoundReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(180deg, #f0f4f8 0%, #ffffff 100%)",
      paddingTop: "30px",
      paddingBottom: "4rem",
    },
    header: {
      textAlign: "center",
      marginBottom: "2.5rem",
      animation: "fadeInUp 0.6s ease-out",
    },
    title: {
      fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
      fontWeight: 800,
      background: "linear-gradient(135deg, #1e293b 0%, #2c5aa0 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      marginBottom: "0.75rem",
    },
    subtitle: {
      fontSize: "1.1rem",
      color: "#64748b",
      fontWeight: 500,
    },
    tabsContainer: {
      display: "flex",
      justifyContent: "center",
      gap: "1rem",
      marginBottom: "3rem",
      flexWrap: "wrap",
    },
    tab: {
      padding: "0.875rem 2rem",
      background: "#ffffff",
      color: "#64748b",
      border: "2px solid #e2e8f0",
      borderRadius: "12px",
      fontSize: "1rem",
      fontWeight: 600,
      cursor: "pointer",
      transition: "all 0.3s ease",
      minWidth: "150px",
    },
    tabActive: {
      background: "linear-gradient(135deg, #2c5aa0 0%, #4a7bc8 100%)",
      color: "#ffffff",
      border: "2px solid #2c5aa0",
      boxShadow: "0 4px 12px rgba(44, 90, 160, 0.25)",
    },
    loadingContainer: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "4rem 0",
    },
    loadingText: {
      marginTop: "1.5rem",
      color: "#64748b",
      fontSize: "1.1rem",
    },
    reportCard: {
      background: "#ffffff",
      border: "2px solid #e2e8f0",
      borderRadius: "20px",
      overflow: "hidden",
      transition: "all 0.3s ease",
      height: "100%",
      width: '60%',
      margin: '0 auto',
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
      animation: "scaleIn 0.5s ease-out",
    },
    imageWrapper: {
      height: "200px",
      overflow: "hidden",
      background: "#f8fafc",
      position: "relative",
    },
    reportImage: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.4s ease",
    },
    cardBody: {
      padding: "1.5rem",
    },
    cardHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "1rem",
    },
    itemTitle: {
      fontSize: "1.35rem",
      fontWeight: 700,
      color: "#1e293b",
      margin: 0,
    },
    badge: {
      padding: "0.4rem 0.9rem",
      borderRadius: "8px",
      fontSize: "0.8rem",
      fontWeight: 600,
    },
    badgePending: {
      background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
      color: "#ffffff",
    },
    badgeReturned: {
      background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      color: "#ffffff",
    },
    badgeArchived: {
      background: "linear-gradient(135deg, #6b7280 0%, #4b5563 100%)",
      color: "#ffffff",
    },
    detailRow: {
      display: "flex",
      gap: "0.5rem",
      marginBottom: "0.6rem",
      fontSize: "0.95rem",
    },
    detailLabel: {
      fontWeight: 600,
      color: "#475569",
      minWidth: "70px",
    },
    detailValue: {
      color: "#64748b",
    },
    description: {
      color: "#1e293b",
      fontStyle: "italic",
      marginTop: "1rem",
      padding: "1rem",
      background: "#f8fafc",
      borderRadius: "12px",
      borderLeft: "3px solid #2c5aa0",
      fontSize: "0.95rem",
      lineHeight: 1.5,
    },
    markReturnedBtn: {
      width: "100%",
      padding: "0.75rem",
      background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      color: "#ffffff",
      border: "none",
      borderRadius: "12px",
      fontSize: "0.95rem",
      fontWeight: 600,
      cursor: "pointer",
      transition: "all 0.3s ease",
      marginTop: "1rem",
      boxShadow: "0 4px 12px rgba(16, 185, 129, 0.25)",
    },
    emptyState: {
      textAlign: "center",
      padding: "4rem 2rem",
      animation: "fadeInUp 0.6s ease-out",
    },
    emptyIcon: {
      fontSize: "5rem",
      marginBottom: "1.5rem",
      opacity: 0.6,
    },
    emptyTitle: {
      fontSize: "1.75rem",
      fontWeight: 700,
      color: "#1e293b",
      marginBottom: "0.75rem",
    },
    emptyText: {
      color: "#64748b",
      fontSize: "1.1rem",
      maxWidth: "400px",
      margin: "0 auto",
    },
  };
// eslint-disable-next-line
  useEffect(() => {
    fetchReports();
  }, [activeTab]);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:5000/api/reports/${activeTab}`,
      );

      if (activeTab === "lost") {
        setLostReports(response.data.reports || []);
      } else {
        setFoundReports(response.data.reports || []);
      }
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch reports:", err);
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: (
        <span style={{ ...styles.badge, ...styles.badgePending }}>Pending</span>
      ),
      returned: (
        <span style={{ ...styles.badge, ...styles.badgeReturned }}>
          Returned
        </span>
      ),
      archived: (
        <span style={{ ...styles.badge, ...styles.badgeArchived }}>
          Archived
        </span>
      ),
    };
    return badges[status] || <span style={styles.badge}>{status}</span>;
  };

  const handleMarkReturned = async (reportId) => {
    try {
      await axios.post("http://localhost:5000/api/item/returned", {
        itemType: activeTab,
        itemId: reportId,
      });
      fetchReports();
    } catch (err) {
      console.error("Failed to mark as returned:", err);
    }
  };

  const renderReports = (reports) => {
    if (loading) {
      return (
        <div style={styles.loadingContainer}>
          <Spinner
            animation="border"
            style={{ width: "4rem", height: "4rem", color: "#2c5aa0" }}
          />
          <p style={styles.loadingText}>Loading your reports...</p>
        </div>
      );
    }

    if (reports.length === 0) {
      return (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>📭</div>
          <h4 style={styles.emptyTitle}>No {activeTab} items reported</h4>
          <p style={styles.emptyText}>
            Your {activeTab} item reports will appear here
          </p>
        </div>
      );
    }
    return (
      <Row>
        {reports.map((report, index) => (
          <Col xs={12} md={6} lg={4} key={report.id} className="mb-4">
            <div
              style={{
                ...styles.reportCard,
                animationDelay: `${index * 0.1}s`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow =
                  "0 16px 48px rgba(44, 90, 160, 0.15)";
                e.currentTarget.style.borderColor = "#2c5aa0";
                const img = e.currentTarget.querySelector("img");
                if (img) img.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 20px rgba(0, 0, 0, 0.05)";
                e.currentTarget.style.borderColor = "#e2e8f0";
                const img = e.currentTarget.querySelector("img");
                if (img) img.style.transform = "scale(1)";
              }}
            >
              <div style={styles.imageWrapper}>
                <img
                  src={
                    report.image
                      ? `data:image/jpeg;base64,${report.image}`
                      : "https://via.placeholder.com/400x300"
                  }
                  alt={report.item_type}
                  style={styles.reportImage}
                />
              </div>

              <div style={styles.cardBody}>
                <div style={styles.cardHeader}>
                  <h3 style={styles.itemTitle}>{report.item_type}</h3>
                  {getStatusBadge(report.status)}
                </div>

                <div>
                  <div style={styles.detailRow}>
                    <span style={styles.detailLabel}>Color:</span>
                    <span style={styles.detailValue}>{report.color}</span>
                  </div>
                  <div style={styles.detailRow}>
                    <span style={styles.detailLabel}>Location:</span>
                    <span style={styles.detailValue}>{report.location}</span>
                  </div>
                  {/* <div style={styles.detailRow}>
                    <span style={styles.detailLabel}>Date:</span>
                    <span style={styles.detailValue}>
                      {new Date(report.date_lost || report.date_found).toLocaleDateString()}
                    </span>
                  </div> */}
                  <div style={styles.detailRow}>
                    <span style={styles.detailLabel}>Date:</span>
                    <span style={styles.detailValue}>
                      {new Date(
                        activeTab === "lost"
                          ? report.date_lost
                          : report.date_found,
                      ).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div style={styles.description}>{report.description}</div>

                {report.status === "pending" && (
                  <button
                    style={styles.markReturnedBtn}
                    onClick={() => handleMarkReturned(report.id)}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow =
                        "0 8px 24px rgba(16, 185, 129, 0.35)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow =
                        "0 4px 12px rgba(16, 185, 129, 0.25)";
                    }}
                  >
                    Mark as Returned
                  </button>
                )}
              </div>
            </div>
          </Col>
        ))}
      </Row>
    );
  };

  return (
    <div style={styles.page}>
      <Container>
        <div style={styles.header}>
          <h1 style={styles.title}>My Reports</h1>
          <p style={styles.subtitle}>Track and manage your reported items</p>
        </div>

        <div style={styles.tabsContainer}>
          <button
            style={
              activeTab === "lost"
                ? { ...styles.tab, ...styles.tabActive }
                : styles.tab
            }
            onClick={() => setActiveTab("lost")}
            onMouseEnter={(e) => {
              if (activeTab !== "lost") {
                e.target.style.borderColor = "#2c5aa0";
                e.target.style.color = "#2c5aa0";
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== "lost") {
                e.target.style.borderColor = "#e2e8f0";
                e.target.style.color = "#64748b";
              }
            }}
          >
            Lost Items
          </button>
          <button
            style={
              activeTab === "found"
                ? { ...styles.tab, ...styles.tabActive }
                : styles.tab
            }
            onClick={() => setActiveTab("found")}
            onMouseEnter={(e) => {
              if (activeTab !== "found") {
                e.target.style.borderColor = "#2c5aa0";
                e.target.style.color = "#2c5aa0";
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== "found") {
                e.target.style.borderColor = "#e2e8f0";
                e.target.style.color = "#64748b";
              }
            }}
          >
            Found Items
          </button>
        </div>

        {activeTab === "lost"
          ? renderReports(lostReports)
          : renderReports(foundReports)}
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

export default MyReportsPage;
