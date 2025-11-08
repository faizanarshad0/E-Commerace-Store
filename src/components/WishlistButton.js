import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToWishlist, removeFromWishlist, selectIsInWishlist } from '../features/wishlist/wishlistSlice';
import { addNotification } from '../features/notifications/notificationsSlice';

const WishlistButton = ({ product, size = 'medium' }) => {
  const dispatch = useDispatch();
  const isInWishlist = useSelector(selectIsInWishlist(product.id));

  const handleWishlistToggle = (e) => {
    e.stopPropagation(); // Prevent card click
    
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
      dispatch(addNotification({
        type: 'info',
        message: `${product.title.substring(0, 30)}... removed from wishlist`,
        duration: 2000,
      }));
    } else {
      dispatch(addToWishlist(product));
      dispatch(addNotification({
        type: 'success',
        message: `${product.title.substring(0, 30)}... added to wishlist!`,
        duration: 2000,
      }));
    }
  };

  const getSize = () => {
    switch (size) {
      case 'small': return { width: '28px', height: '28px', fontSize: '14px' };
      case 'large': return { width: '44px', height: '44px', fontSize: '20px' };
      default: return { width: '36px', height: '36px', fontSize: '16px' };
    }
  };

  return (
    <button
      onClick={handleWishlistToggle}
      style={{
        ...styles.wishlistButton,
        ...getSize(),
        ...(isInWishlist ? styles.active : {}),
      }}
      className="wishlist-btn hover-scale"
      title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      {isInWishlist ? '❤️' : '🤍'}
    </button>
  );
};

const styles = {
  wishlistButton: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    border: 'none',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.9)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    zIndex: 2,
  },
  active: {
    background: 'rgba(220, 53, 69, 0.1)',
    transform: 'scale(1.1)',
  },
};

export default WishlistButton;