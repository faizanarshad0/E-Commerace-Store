import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../features/cart/cartSlice';
import { addNotification } from '../features/notifications/notificationsSlice';

const QuickAddButton = ({ product, variant = 'primary' }) => {
  const [isAdding, setIsAdding] = useState(false);
  const dispatch = useDispatch();

  const handleQuickAdd = (e) => {
    e.stopPropagation(); // Prevent card click
    setIsAdding(true);

    // Add to cart
    dispatch(addItem(product));
    
    // Show success notification
    dispatch(addNotification({
      type: 'success',
      message: `${product.title.substring(0, 30)}... added to cart!`,
      duration: 2000,
    }));

    // Reset button state
    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  const getVariantStyles = () => {
    const variants = {
      primary: {
        background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
        color: 'white',
      },
      success: {
        background: 'linear-gradient(135deg, #28a745 0%, #1e7e34 100%)',
        color: 'white',
      },
      outline: {
        background: 'transparent',
        color: '#007bff',
        border: '2px solid #007bff',
      },
    };
    return variants[variant] || variants.primary;
  };

  return (
    <button
      onClick={handleQuickAdd}
      disabled={isAdding}
      style={{
        ...styles.quickAddButton,
        ...getVariantStyles(),
        ...(isAdding ? styles.adding : {}),
      }}
      className="quick-add-btn hover-lift"
    >
      {isAdding ? (
        <>
          <span style={styles.spinner}></span>
          Adding...
        </>
      ) : (
        <>
          <span style={styles.icon}>🛒</span>
          Quick Add
        </>
      )}
    </button>
  );
};

const styles = {
  quickAddButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    position: 'relative',
    overflow: 'hidden',
  },
  adding: {
    opacity: 0.8,
    cursor: 'not-allowed',
  },
  icon: {
    fontSize: '14px',
  },
  spinner: {
    width: '14px',
    height: '14px',
    border: '2px solid rgba(255,255,255,0.3)',
    borderTop: '2px solid white',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
};

export default QuickAddButton;