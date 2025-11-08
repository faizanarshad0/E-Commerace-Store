import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../features/cart/cartSlice';
import { addNotification } from '../features/notifications/notificationsSlice';
import ProductReviews from './ProductReviews';

const ProductDetailsModal = ({ product, onClose }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addItem(product));
    dispatch(addNotification({
      type: 'success',
      message: `${product.title.substring(0, 30)}... added to cart!`,
      duration: 2000,
    }));
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} style={styles.starFilled}>★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" style={styles.starHalf}>★</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} style={styles.starEmpty}>★</span>);
    }

    return <div style={styles.starsContainer}>{stars}</div>;
  };

  const getEnhancedDescription = (product) => {
    const baseDescription = product.description;
    
    // Add professional descriptions based on category
    const categoryDescriptions = {
      "men's clothing": "Premium quality men's apparel designed for comfort and style. Made with high-grade materials and attention to detail.",
      "women's clothing": "Elegant women's fashion that combines contemporary style with exceptional comfort. Perfect for any occasion.",
      "jewelery": "Exquisite jewelry crafted with precision and care. Each piece is designed to add elegance to your collection.",
      "electronics": "Cutting-edge technology with advanced features and reliable performance. Backed by quality assurance and warranty."
    };

    const categoryDesc = categoryDescriptions[product.category] || "High-quality product with excellent craftsmanship and attention to detail.";
    
    return `${categoryDesc}\n\n${baseDescription}`;
  };

  const getProductFeatures = (product) => {
    const commonFeatures = [
      "✓ High-quality materials",
      "✓ Excellent craftsmanship",
      "✓ Fast shipping available",
      "✓ Customer satisfaction guaranteed"
    ];

    const categoryFeatures = {
      "men's clothing": [
        "✓ Comfortable fit",
        "✓ Durable fabric",
        "✓ Easy care instructions",
        "✓ Multiple size options"
      ],
      "women's clothing": [
        "✓ Flattering design",
        "✓ Premium fabric blend",
        "✓ Versatile styling",
        "✓ Size guide available"
      ],
      "jewelery": [
        "✓ Hypoallergenic materials",
        "✓ Tarnish resistant",
        "✓ Gift box included",
        "✓ Lifetime warranty"
      ],
      "electronics": [
        "✓ Latest technology",
        "✓ Energy efficient",
        "✓ User-friendly interface",
        "✓ Technical support included"
      ]
    };

    return categoryFeatures[product.category] || commonFeatures;
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2 style={styles.title}>Product Details</h2>
          <button onClick={onClose} style={styles.closeButton}>×</button>
        </div>

        <div style={styles.content}>
          <div style={styles.productSection}>
            <div style={styles.imageSection}>
              <img 
                src={product.image} 
                alt={product.title}
                style={styles.productImage}
              />
            </div>

            <div style={styles.infoSection}>
              <h1 style={styles.productTitle}>{product.title}</h1>
              
              <div style={styles.ratingSection}>
                {product.rating && (
                  <>
                    {renderStars(product.rating.rate)}
                    <span style={styles.ratingText}>
                      {product.rating.rate.toFixed(1)} out of 5 stars
                    </span>
                    <span style={styles.reviewCount}>
                      ({product.rating.count} customer reviews)
                    </span>
                  </>
                )}
              </div>

              <div style={styles.priceSection}>
                <span style={styles.price}>${product.price.toFixed(2)}</span>
                <span style={styles.originalPrice}>${(product.price * 1.2).toFixed(2)}</span>
                <span style={styles.discount}>Save 17%</span>
              </div>

              <div style={styles.categoryBadge}>
                {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
              </div>

              <div style={styles.description}>
                <h3>Product Description</h3>
                <p>{getEnhancedDescription(product)}</p>
              </div>

              <div style={styles.features}>
                <h3>Key Features</h3>
                <ul style={styles.featuresList}>
                  {getProductFeatures(product).map((feature, index) => (
                    <li key={index} style={styles.featureItem}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div style={styles.actions}>
                <button onClick={handleAddToCart} style={styles.addToCartButton}>
                  Add to Cart - ${product.price.toFixed(2)}
                </button>
                <button style={styles.buyNowButton}>
                  Buy Now
                </button>
              </div>

              <div style={styles.shipping}>
                <div style={styles.shippingItem}>
                  <span style={styles.shippingIcon}>🚚</span>
                  <span>Free shipping on orders over $50</span>
                </div>
                <div style={styles.shippingItem}>
                  <span style={styles.shippingIcon}>↩️</span>
                  <span>30-day return policy</span>
                </div>
                <div style={styles.shippingItem}>
                  <span style={styles.shippingIcon}>🛡️</span>
                  <span>2-year warranty included</span>
                </div>
              </div>
            </div>
          </div>

          <ProductReviews product={product} />
        </div>
      </div>
    </div>
  );
};

const styles = {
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
    width: '95%',
    maxWidth: 1000,
    maxHeight: '95vh',
    overflow: 'hidden',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 25px',
    borderBottom: '1px solid #eee',
    backgroundColor: '#f8f9fa',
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
    maxHeight: 'calc(95vh - 80px)',
    overflowY: 'auto',
  },
  productSection: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 30,
    marginBottom: 30,
  },
  imageSection: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  productImage: {
    width: '100%',
    maxWidth: 400,
    height: 400,
    objectFit: 'contain',
    borderRadius: 8,
    border: '1px solid #eee',
  },
  infoSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
  productTitle: {
    fontSize: 28,
    fontWeight: 700,
    color: '#333',
    margin: 0,
    lineHeight: 1.3,
  },
  ratingSection: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  starsContainer: {
    display: 'flex',
    gap: 2,
  },
  starFilled: {
    color: '#ffc107',
    fontSize: 18,
  },
  starHalf: {
    color: '#ffc107',
    fontSize: 18,
    opacity: 0.5,
  },
  starEmpty: {
    color: '#ddd',
    fontSize: 18,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: 600,
    color: '#333',
  },
  reviewCount: {
    fontSize: 14,
    color: '#666',
  },
  priceSection: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  price: {
    fontSize: 32,
    fontWeight: 700,
    color: '#e74c3c',
  },
  originalPrice: {
    fontSize: 18,
    color: '#666',
    textDecoration: 'line-through',
  },
  discount: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '4px 8px',
    borderRadius: 4,
    fontSize: 12,
    fontWeight: 600,
  },
  categoryBadge: {
    display: 'inline-block',
    backgroundColor: '#007bff',
    color: 'white',
    padding: '6px 12px',
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  description: {
    marginTop: 10,
  },
  features: {
    marginTop: 10,
  },
  featuresList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  featureItem: {
    padding: '5px 0',
    color: '#28a745',
    fontSize: 14,
  },
  actions: {
    display: 'flex',
    gap: 10,
    marginTop: 20,
  },
  addToCartButton: {
    flex: 1,
    padding: '15px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 16,
    fontWeight: 600,
  },
  buyNowButton: {
    flex: 1,
    padding: '15px 20px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 16,
    fontWeight: 600,
  },
  shipping: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  shippingItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
    fontSize: 14,
    color: '#333',
  },
  shippingIcon: {
    fontSize: 16,
  },
};

export default ProductDetailsModal;