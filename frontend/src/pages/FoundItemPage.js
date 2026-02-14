import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Alert } from 'react-bootstrap';
import axios from 'axios';

function FoundItemPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    itemType: '',
    color: '',
    location: '',
    dateFound: '',
    description: '',
    image: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const styles = {
    page: {
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f0f4f8 0%, #ffffff 100%)',
      paddingTop: '10px',
      paddingBottom: '4rem'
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
      maxWidth: '650px',
      margin: '0 auto',
      background: '#ffffff',
      padding: '2.5rem',
      borderRadius: '24px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
      border: '2px solid #e2e8f0',
      animation: 'fadeInUp 0.7s ease-out'
    },
    formGroup: {
      marginBottom: '1.75rem'
    },
    label: {
      fontWeight: 600,
      color: '#1e293b',
      marginBottom: '0.5rem',
      fontSize: '0.95rem',
      display: 'block'
    },
    required: {
      color: '#ef4444',
      marginLeft: '0.25rem'
    },
    input: {
      width: '100%',
      padding: '0.875rem 1rem',
      border: '2px solid #e2e8f0',
      borderRadius: '12px',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      outline: 'none',
      background: '#ffffff',
      fontFamily: 'inherit',
      boxSizing: 'border-box'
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
      minHeight: '120px',
      fontFamily: 'inherit',
      boxSizing: 'border-box'
    },
    uploadContainer: {
      width: '100%',
      boxSizing: 'border-box'
    },
    imageUploadBox: {
      border: '3px dashed #cbd5e1',
      borderRadius: '16px',
      padding: '2.5rem 1.5rem',
      textAlign: 'center',
      background: '#f8fafc',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'block',
      width: '100%',
      boxSizing: 'border-box'
    },
    imageInput: {
      display: 'none'
    },
    uploadIcon: {
      fontSize: '3.5rem',
      marginBottom: '1rem'
    },
    uploadTextBold: {
      color: '#1e293b',
      fontSize: '1rem',
      fontWeight: 600,
      marginBottom: '0.5rem'
    },
    uploadTextNormal: {
      color: '#64748b',
      fontSize: '0.95rem',
      marginBottom: '0.25rem'
    },
    uploadSubtext: {
      color: '#94a3b8',
      fontSize: '0.875rem',
      marginTop: '0.5rem'
    },
    imagePreviewContainer: {
      marginTop: '1.5rem',
      borderRadius: '16px',
      overflow: 'hidden',
      border: '2px solid #e2e8f0',
      position: 'relative',
      width: '100%',
      boxSizing: 'border-box'
    },
    previewImg: {
      width: '100%',
      height: 'auto',
      maxHeight: '350px',
      objectFit: 'contain',
      display: 'block',
      background: '#f8fafc'
    },
    removeBtn: {
      position: 'absolute',
      top: '12px',
      right: '12px',
      background: '#ef4444',
      color: '#ffffff',
      border: 'none',
      borderRadius: '50%',
      width: '36px',
      height: '36px',
      cursor: 'pointer',
      fontSize: '1.5rem',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
      transition: 'all 0.2s',
      lineHeight: 1
    },
    privacyNote: {
      textAlign: 'center',
      padding: '1rem',
      background: 'rgba(44, 90, 160, 0.05)',
      borderRadius: '12px',
      marginBottom: '1.5rem',
      border: '1px solid rgba(44, 90, 160, 0.1)'
    },
    privacyText: {
      color: '#64748b',
      fontSize: '0.9rem',
      margin: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem'
    },
    submitBtn: {
      width: '100%',
      padding: '1rem',
      background: 'linear-gradient(135deg, #2c5aa0 0%, #4a7bc8 100%)',
      color: '#ffffff',
      border: 'none',
      borderRadius: '12px',
      fontSize: '1.1rem',
      fontWeight: 700,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 16px rgba(44, 90, 160, 0.3)'
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setFormData({ ...formData, image: null });
    setImagePreview(null);
    document.getElementById('image-upload').value = '';
  };
  const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');

  if (!formData.image) {
    setError('Please upload an image of the found item');
    return;
  }

  setLoading(true);
  const data = new FormData();
  Object.keys(formData).forEach(key => {
    data.append(key, formData[key]);
  });

  try {
    const response = await axios.post('http://localhost:5000/api/report/found', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    
    // Navigate to match results with the matches data
    navigate('/matches', { 
      state: { 
        matches: response.data.matches, 
        itemType: 'found', 
        itemId: response.data.report_id 
      } 
    });
  } catch (err) {
    setError(err.response?.data?.error || 'Failed to submit report');
    setLoading(false);
  }
};
  return (
    <div style={styles.page}>
      <Container>
        <div style={styles.header}>
          <h1 style={styles.title}>Report Found Item</h1>
          <p style={styles.subtitle}>Help someone get their belonging back</p>
        </div>

        <div style={styles.formCard}>
          {error && (
            <Alert variant="danger" style={{ borderRadius: '12px', marginBottom: '1.5rem' }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            {/* Item Type */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                Item Type<span style={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="itemType"
                value={formData.itemType}
                onChange={handleChange}
                placeholder="e.g., Phone, Wallet, Keys, Laptop"
                required
                style={styles.input}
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

            {/* Color */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                Color<span style={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="e.g., Black, Blue, Red"
                required
                style={styles.input}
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

            {/* Location */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                Location Found<span style={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Central Park, Main Street"
                required
                style={styles.input}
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

            {/* Date Found */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                Date Found<span style={styles.required}>*</span>
              </label>
              <input
                type="date"
                name="dateFound"
                value={formData.dateFound}
                onChange={handleChange}
                max={new Date().toISOString().split('T')[0]}
                required
                style={styles.input}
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

            {/* Description */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                Description<span style={styles.required}>*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe any unique features or details..."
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

            {/* Image Upload */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                Upload Image<span style={styles.required}>*</span>
              </label>
              
              <div style={styles.uploadContainer}>
                {!imagePreview ? (
                  <label
                    htmlFor="image-upload"
                    style={styles.imageUploadBox}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#2c5aa0';
                      e.currentTarget.style.background = '#f0f4f8';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#cbd5e1';
                      e.currentTarget.style.background = '#f8fafc';
                    }}
                  >
                    <div style={styles.uploadIcon}>📸</div>
                    <div style={styles.uploadTextBold}>Click to upload</div>
                    <div style={styles.uploadTextNormal}>or drag and drop</div>
                    <div style={styles.uploadSubtext}>PNG, JPG, JPEG (MAX. 5MB)</div>
                  </label>
                ) : (
                  <div style={styles.imagePreviewContainer}>
                    <img src={imagePreview} alt="Preview" style={styles.previewImg} />
                    <button
                      type="button"
                      onClick={removeImage}
                      style={styles.removeBtn}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.1)';
                        e.target.style.background = '#dc2626';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)';
                        e.target.style.background = '#ef4444';
                      }}
                    >
                      ×
                    </button>
                  </div>
                )}
                
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  required={!imagePreview}
                  style={styles.imageInput}
                />
              </div>
            </div>

            {/* Privacy Note */}
            <div style={styles.privacyNote}>
              <p style={styles.privacyText}>
                <span>🔒</span>
                <span>Your information is used only for matching purposes</span>
              </p>
            </div>

            {/* Submit Button */}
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
              {loading ? 'Submitting...' : 'Report Found Item'}
            </button>
          </form>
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
      `}</style>
    </div>
  );
}

export default FoundItemPage;