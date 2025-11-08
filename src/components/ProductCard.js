import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../features/cart/cartSlice';
import { addNotification } from '../features/notifications/notificationsSlice';
import { addViewedProduct } from '../features/recommendations/recommendationsSlice';
import ProductDetailsModal from './ProductDetailsModal';
import WishlistButton from './WishlistButton';
import QuickAddButton from './QuickAddButton';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [showDetails, setShowDetails] = useState(false);
  
  useEffect(() => {
    // Track product view for analytics and recommendations only once per product
    dispatch(addViewedProduct(product));
  }, [product.id, dispatch]); // Only depend on product.id to avoid unnecessary re-renders
  
  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevent opening modal when clicking add to cart
    dispatch(addItem(product));
    dispatch(addNotification({
      type: 'success',
      message: `${product.title.substring(0, 30)}... added to cart!`,
      duration: 2000,
    }));
  };

  const handleCardClick = () => {
    setShowDetails(true);
  };

  const renderStars = (rating) => {
    // Show default rating if no rating provided
    const ratingData = rating || { rate: 4.0, count: 0 };
    
    const stars = [];
    const fullStars = Math.floor(ratingData.rate);
    const hasHalfStar = ratingData.rate % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} style={styles.starFilled}>★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" style={styles.starHalf}>★</span>);
    }

    const emptyStars = 5 - Math.ceil(ratingData.rate);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} style={styles.starEmpty}>★</span>);
    }

    return (
      <div style={styles.ratingContainer}>
        <div style={styles.stars}>{stars}</div>
        <span style={styles.ratingText}>
          {ratingData.rate.toFixed(1)} {ratingData.count > 0 ? `(${ratingData.count})` : ''}
        </span>
      </div>
    );
  };

  const getShortDescription = (product) => {
    // Use actual product description if available, otherwise use category-based description
    if (product.description && product.description.length > 10) {
      return product.description.length > 100 
        ? product.description.substring(0, 100) + '...'
        : product.description;
    }
    
    const descriptions = {
      "men's clothing": "Premium men's apparel with superior comfort and style",
      "women's clothing": "Elegant women's fashion for every occasion", 
      "jewelery": "Exquisite jewelry crafted with precision and care",
      "electronics": "Advanced technology with reliable performance"
    };
    
    return descriptions[product.category] || "High-quality product with excellent craftsmanship";
  };

  return (
    <>
      <div 
        style={styles.card} 
        onClick={handleCardClick}
        className="product-card animate-fadeIn"
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
          e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
        }}
      >
        <div style={styles.imageContainer}>
          <div style={styles.imageWrapper}>
            <img src={product.image} alt={product.title} style={styles.image} />
            <div style={styles.imageOverlay}>
              <QuickAddButton product={product} variant="outline" />
            </div>
          </div>
          
          {/* Wishlist Button */}
          <WishlistButton product={product} size="medium" />
          
          <div style={styles.categoryBadge} className="animate-slideInRight">
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </div>
          {product.rating && product.rating.rate >= 4.5 && (
            <div style={styles.bestSellerBadge} className="animate-bounce">
              ⭐ Best Seller
            </div>
          )}
        </div>
        <div style={styles.content}>
          <h4 style={styles.title}>{product.title}</h4>
          <p style={styles.description}>{getShortDescription(product)}</p>
          
          {/* Rating - Always show */}
          {renderStars(product.rating)}
          
          <div style={styles.priceContainer}>
            <span style={styles.price}>${product.price.toFixed(2)}</span>
            <span style={styles.originalPrice}>${(product.price * 1.2).toFixed(2)}</span>
            <span style={styles.discount}>17% OFF</span>
          </div>
          
          <button 
            onClick={handleAddToCart} 
            style={styles.button}
            className="btn-animated"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #0056b3 0%, #004085 100%)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <span style={styles.buttonIcon}>🛒</span>
            Add to Cart
          </button>
        </div>
        
        {/* Shine effect */}
        <div style={styles.shine}></div>
      </div>
      
      {showDetails && (
        <ProductDetailsModal 
          product={product} 
          onClose={() => setShowDetails(false)} 
        />
      )}
    </>
  );
};

const styles = {
  card: {
    border: '1px solid rgba(0,0,0,0.08)',
    borderRadius: 16,
    padding: 0,
    background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
    overflow: 'hidden',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    transform: 'translateY(0)',
  },
  imageContainer: {
    position: 'relative',
    padding: 15,
    backgroundColor: '#f8f9fa',
    height: 200,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
  },
  categoryBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#007bff',
    color: 'white',
    padding: '4px 8px',
    borderRadius: 12,
    fontSize: 10,
    fontWeight: 500,
    textTransform: 'uppercase',
  },
  content: {
    padding: 15,
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  title: {
    fontSize: 14,
    fontWeight: 600,
    margin: '0 0 8px 0',
    height: 40,
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    lineHeight: '1.4',
    color: '#333',
  },
  description: {
    fontSize: 13,
    color: '#555',
    margin: '0 0 12px 0',
    height: 'auto',
    minHeight: '36px',
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    lineHeight: '1.4',
    fontWeight: '400',
  },
  ratingContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
    padding: '4px 0',
  },
  stars: {
    display: 'flex',
    gap: 2,
  },
  starFilled: {
    color: '#ffc107',
    fontSize: 16,
    textShadow: '0 1px 2px rgba(0,0,0,0.1)',
  },
  starHalf: {
    color: '#ffc107',
    fontSize: 16,
    opacity: 0.6,
    textShadow: '0 1px 2px rgba(0,0,0,0.1)',
  },
  starEmpty: {
    color: '#e0e0e0',
    fontSize: 16,
  },
  ratingText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
    marginLeft: '4px',
  },
  priceContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 15,
  },
  price: {
    fontSize: 18,
    fontWeight: 700,
    color: '#e74c3c',
  },
  originalPrice: {
    fontSize: 14,
    color: '#999',
    textDecoration: 'line-through',
  },
  button: {
    width: '100%',
    padding: '12px 16px',
    background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
    color: 'white',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 600,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    marginTop: 'auto',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonIcon: {
    fontSize: 16,
    transition: 'transform 0.3s ease',
  },
  imageWrapper: {
    position: 'relative',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 123, 255, 0.9)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  quickView: {
    color: 'white',
    fontSize: 14,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  bestSellerBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#ffc107',
    color: '#212529',
    padding: '4px 8px',
    borderRadius: 12,
    fontSize: 10,
    fontWeight: 600,
    textTransform: 'uppercase',
    boxShadow: '0 2px 8px rgba(255, 193, 7, 0.3)',
  },
  discount: {
    backgroundColor: '#dc3545',
    color: 'white',
    padding: '2px 6px',
    borderRadius: 4,
    fontSize: 10,
    fontWeight: 600,
    textTransform: 'uppercase',
  },
  shine: {
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
    transition: 'left 0.6s ease',
    pointerEvents: 'none',
  },
};

export default ProductCard;