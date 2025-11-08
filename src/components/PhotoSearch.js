import React, { useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import { useGetProductsQuery } from '../services/productsApi';
import { addNotification } from '../features/notifications/notificationsSlice';
import { useDispatch } from 'react-redux';
import ProductCard from './ProductCard';

const PhotoSearch = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const fileInputRef = useRef(null);
  const dispatch = useDispatch();
  
  const { data: products } = useGetProductsQuery();

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target.result);
        performImageSearch(file);
      };
      reader.readAsDataURL(file);
    }
  };

  const performImageSearch = async (imageFile) => {
    setIsSearching(true);
    
    // Simulate image recognition API call
    // In a real app, you'd use Google Vision API, Clarifai, or similar
    setTimeout(() => {
      if (!products) {
        setIsSearching(false);
        return;
      }

      // Mock image recognition results
      const mockRecognitionResults = [
        'clothing', 'shirt', 'fashion', 'electronics', 'jewelry', 'accessories'
      ];
      
      const randomKeyword = mockRecognitionResults[
        Math.floor(Math.random() * mockRecognitionResults.length)
      ];

      // Search products based on mock recognition
      const results = products.filter(product => 
        product.title.toLowerCase().includes(randomKeyword) ||
        product.category.toLowerCase().includes(randomKeyword) ||
        product.description.toLowerCase().includes(randomKeyword)
      ).slice(0, 8);

      setSearchResults(results);
      setIsSearching(false);

      dispatch(addNotification({
        type: 'info',
        message: `Found ${results.length} similar products based on your image!`,
        duration: 3000,
      }));
    }, 2000);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setUploadedImage(e.target.result);
          performImageSearch(file);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        style={styles.triggerButton}
        title="Search by Photo"
      >
        📷 Photo Search
      </button>
    );
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2 style={styles.title}>Search by Photo</h2>
          <button onClick={() => setIsOpen(false)} style={styles.closeButton}>
            ×
          </button>
        </div>

        <div style={styles.content}>
          {!uploadedImage ? (
            <div
              style={styles.uploadArea}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <div style={styles.uploadIcon}>📷</div>
              <h3>Upload or drag an image</h3>
              <p>We'll find similar products for you</p>
              <button style={styles.uploadButton}>Choose Image</button>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={styles.hiddenInput}
              />
            </div>
          ) : (
            <div style={styles.searchContainer}>
              <div style={styles.imagePreview}>
                <img src={uploadedImage} alt="Uploaded" style={styles.previewImage} />
                <button
                  onClick={() => {
                    setUploadedImage(null);
                    setSearchResults([]);
                  }}
                  style={styles.removeImageButton}
                >
                  ×
                </button>
              </div>

              {isSearching ? (
                <div style={styles.searchingState}>
                  <div style={styles.spinner}></div>
                  <p>Analyzing your image...</p>
                  <p style={styles.searchingSubtext}>
                    Using AI to find similar products
                  </p>
                </div>
              ) : searchResults.length > 0 ? (
                <div style={styles.results}>
                  <h3 style={styles.resultsTitle}>
                    Found {searchResults.length} similar products
                  </h3>
                  <div style={styles.resultsGrid}>
                    {searchResults.map((product) => (
                      <div key={product.id} style={styles.resultItem}>
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={styles.noResults}>
                  <p>No similar products found. Try a different image!</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  triggerButton: {
    padding: '10px 16px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 12,
    width: '90%',
    maxWidth: 800,
    maxHeight: '90vh',
    overflow: 'hidden',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 25px',
    borderBottom: '1px solid #eee',
  },
  title: {
    margin: 0,
    fontSize: 24,
    color: '#333',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: 24,
    cursor: 'pointer',
    color: '#666',
  },
  content: {
    padding: 25,
    maxHeight: 'calc(90vh - 80px)',
    overflowY: 'auto',
  },
  uploadArea: {
    border: '2px dashed #ddd',
    borderRadius: 12,
    padding: 60,
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'border-color 0.2s',
  },
  uploadIcon: {
    fontSize: 48,
    marginBottom: 20,
  },
  uploadButton: {
    padding: '12px 24px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 16,
    marginTop: 20,
  },
  hiddenInput: {
    display: 'none',
  },
  searchContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  imagePreview: {
    position: 'relative',
    alignSelf: 'center',
  },
  previewImage: {
    maxWidth: 200,
    maxHeight: 200,
    objectFit: 'contain',
    borderRadius: 8,
    border: '1px solid #ddd',
  },
  removeImageButton: {
    position: 'absolute',
    top: -10,
    right: -10,
    width: 30,
    height: 30,
    borderRadius: '50%',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    fontSize: 16,
  },
  searchingState: {
    textAlign: 'center',
    padding: 40,
  },
  spinner: {
    width: 40,
    height: 40,
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #007bff',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    margin: '0 auto 20px',
  },
  searchingSubtext: {
    fontSize: 14,
    color: '#666',
  },
  results: {
    width: '100%',
  },
  resultsTitle: {
    marginBottom: 20,
    color: '#333',
  },
  resultsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 15,
  },
  resultItem: {
    // Additional styling if needed
  },
  noResults: {
    textAlign: 'center',
    padding: 40,
    color: '#666',
  },
};

// Add CSS animation for spinner
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(styleSheet);

export default PhotoSearch;