import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useGetProductsQuery } from '../services/productsApi';
import {
  selectPersonalizedFeed,
  selectViewedProducts,
  updatePersonalizedFeed,
  clearRecommendations,
} from '../features/recommendations/recommendationsSlice';
import ProductCard from './ProductCard';

const PersonalizedFeed = () => {
  const dispatch = useDispatch();
  const { data: products } = useGetProductsQuery();
  const personalizedFeed = useSelector(selectPersonalizedFeed);
  const viewedProducts = useSelector(selectViewedProducts);
  const [expandedSections, setExpandedSections] = useState({});

  useEffect(() => {
    if (products && products.length > 0) {
      dispatch(updatePersonalizedFeed(products));
    }
  }, [products, viewedProducts.length, dispatch]); // Use viewedProducts.length instead of the entire array

  const handleViewAll = (sectionIndex, sectionTitle) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionIndex]: !prev[sectionIndex]
    }));
  };

  const handleClearHistory = () => {
    dispatch(clearRecommendations());
  };

  if (!personalizedFeed.length) {
    return null;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Personalized for You</h2>
        <p style={styles.subtitle}>
          Based on your browsing history and preferences
        </p>
      </div>

      {personalizedFeed.map((section, index) => {
        const isExpanded = expandedSections[index];
        const displayProducts = isExpanded ? section.products : section.products.slice(0, 6);
        
        return (
          <div key={index} style={styles.section}>
            <div style={styles.sectionHeader}>
              <h3 style={styles.sectionTitle}>{section.title}</h3>
              {section.products.length > 6 && (
                <button 
                  onClick={() => handleViewAll(index, section.title)}
                  style={styles.viewAllButton}
                >
                  {isExpanded ? 'Show Less' : `View All (${section.products.length})`}
                </button>
              )}
            </div>
            
            <div style={styles.productsGrid}>
              {displayProducts.map((product) => (
                <div key={product.id} style={styles.productWrapper}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {viewedProducts.length > 0 && (
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <h3 style={styles.sectionTitle}>Recently Viewed</h3>
            <button 
              onClick={handleClearHistory}
              style={styles.clearButton}
            >
              Clear History
            </button>
          </div>
          
          <div style={styles.recentlyViewed}>
            {viewedProducts.slice(0, 6).map((product) => (
              <div key={product.id} style={styles.recentItem}>
                <img 
                  src={product.image} 
                  alt={product.title}
                  style={styles.recentImage}
                />
                <div style={styles.recentInfo}>
                  <h4 style={styles.recentTitle}>
                    {product.title.substring(0, 30)}...
                  </h4>
                  <p style={styles.recentPrice}>${product.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    marginBottom: 40,
  },
  header: {
    textAlign: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 700,
    color: '#333',
    margin: '0 0 10px 0',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    margin: 0,
  },
  section: {
    marginBottom: 40,
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 600,
    color: '#333',
    margin: 0,
  },
  viewAllButton: {
    padding: '8px 16px',
    backgroundColor: 'transparent',
    color: '#007bff',
    border: '1px solid #007bff',
    borderRadius: 20,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
    transition: 'all 0.2s',
  },
  clearButton: {
    padding: '8px 16px',
    backgroundColor: 'transparent',
    color: '#dc3545',
    border: '1px solid #dc3545',
    borderRadius: 20,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
    transition: 'all 0.2s',
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: 20,
  },
  productWrapper: {
    // Additional wrapper styling if needed
  },
  recentlyViewed: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 15,
  },
  recentItem: {
    display: 'flex',
    gap: 10,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 8,
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  recentImage: {
    width: 60,
    height: 60,
    objectFit: 'contain',
    borderRadius: 4,
  },
  recentInfo: {
    flex: 1,
  },
  recentTitle: {
    fontSize: 14,
    fontWeight: 500,
    margin: '0 0 5px 0',
    color: '#333',
  },
  recentPrice: {
    fontSize: 16,
    fontWeight: 600,
    color: '#007bff',
    margin: 0,
  },
};

export default PersonalizedFeed;