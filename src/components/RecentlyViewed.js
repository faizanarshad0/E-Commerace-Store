import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectViewedProducts } from '../features/recommendations/recommendationsSlice';
import { addItem } from '../features/cart/cartSlice';
import { addNotification } from '../features/notifications/notificationsSlice';

const RecentlyViewed = () => {
  const viewedProducts = useSelector(selectViewedProducts);
  const dispatch = useDispatch();

  if (viewedProducts.length === 0) return null;

  const handleQuickAdd = (product) => {
    dispatch(addItem(product));
    dispatch(addNotification({
      type: 'success',
      message: `${product.title.substring(0, 30)}... added to cart!`,
      duration: 2000,
    }));
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>Recently Viewed</h3>
        <span style={styles.count}>{viewedProducts.length} items</span>
      </div>
      
      <div style={styles.productsContainer}>
        {viewedProducts.slice(0, 6).map((product, index) => (
          <div 
            key={product.id} 
            style={styles.productCard}
            className="animate-fadeIn hover-lift"
          >
            <div style={styles.imageContainer}>
              <img 
                src={product.image} 
                alt={product.title}
                style={styles.productImage}
              />
            </div>
            
            <div style={styles.productInfo}>
              <h4 style={styles.productTitle}>
                {product.title.substring(0, 40)}...
              </h4>
              <div style={styles.productMeta}>
                <span style={styles.productPrice}>
                  ${product.price.toFixed(2)}
                </span>
                {product.rating && (
                  <span style={styles.productRating}>
                    ⭐ {product.rating.rate.toFixed(1)}
                  </span>
                )}
              </div>
              
              <button
                onClick={() => handleQuickAdd(product)}
                style={styles.quickAddButton}
                className="hover-scale"
              >
                Quick Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    marginBottom: '30px',
    padding: '20px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  title: {
    margin: 0,
    fontSize: '20px',
    fontWeight: '600',
    color: '#333',
  },
  count: {
    fontSize: '14px',
    color: '#666',
    backgroundColor: '#f8f9fa',
    padding: '4px 12px',
    borderRadius: '12px',
  },
  productsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '15px',
  },
  productCard: {
    border: '1px solid #e9ecef',
    borderRadius: '8px',
    padding: '12px',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  imageContainer: {
    marginBottom: '10px',
  },
  productImage: {
    width: '100%',
    height: '120px',
    objectFit: 'contain',
    borderRadius: '6px',
  },
  productInfo: {
    textAlign: 'center',
  },
  productTitle: {
    fontSize: '13px',
    fontWeight: '500',
    margin: '0 0 8px 0',
    color: '#333',
    lineHeight: '1.3',
  },
  productMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  productPrice: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#007bff',
  },
  productRating: {
    fontSize: '11px',
    color: '#666',
  },
  quickAddButton: {
    width: '100%',
    padding: '6px 12px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
};

export default RecentlyViewed;