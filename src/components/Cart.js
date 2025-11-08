import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectCartItemsArray,
  selectCartTotal,
  incrementQuantity,
  decrementQuantity,
  removeItem,
  clearCart,
} from '../features/cart/cartSlice';
import { addNotification } from '../features/notifications/notificationsSlice';
import Checkout from './Checkout';

const Cart = () => {
  const items = useSelector(selectCartItemsArray);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const [showCheckout, setShowCheckout] = useState(false);

  const handleRemoveItem = (product) => {
    dispatch(removeItem(product.id));
    dispatch(addNotification({
      type: 'info',
      message: `${product.title.substring(0, 30)}... removed from cart`,
      duration: 2000,
    }));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    dispatch(addNotification({
      type: 'info',
      message: 'Cart cleared',
      duration: 2000,
    }));
  };

  if (items.length === 0) {
    return (
      <div style={styles.emptyCart}>
        <div style={styles.emptyIcon}>🛒</div>
        <p style={styles.emptyText}>Your cart is empty</p>
        <p style={styles.emptySubtext}>Add some products to get started!</p>
      </div>
    );
  }

  return (
    <>
      <div style={styles.cart}>
        <div style={styles.items}>
          {items.map((item) => (
            <div key={item.product.id} style={styles.item}>
              <img 
                src={item.product.image} 
                alt={item.product.title}
                style={styles.itemImage}
              />
              <div style={styles.itemDetails}>
                <h4 style={styles.itemTitle}>
                  {item.product.title.substring(0, 40)}...
                </h4>
                <p style={styles.itemPrice}>${item.product.price.toFixed(2)}</p>
                
                <div style={styles.quantityControls}>
                  <button 
                    onClick={() => dispatch(decrementQuantity(item.product.id))}
                    style={styles.quantityButton}
                  >
                    -
                  </button>
                  <span style={styles.quantity}>{item.quantity}</span>
                  <button 
                    onClick={() => dispatch(incrementQuantity(item.product.id))}
                    style={styles.quantityButton}
                  >
                    +
                  </button>
                </div>
                
                <button 
                  onClick={() => handleRemoveItem(item.product)}
                  style={styles.removeButton}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div style={styles.footer}>
          <div style={styles.total}>
            <strong>Total: ${total.toFixed(2)}</strong>
          </div>
          <button 
            onClick={() => setShowCheckout(true)}
            style={styles.checkoutButton}
          >
            Proceed to Checkout
          </button>
          <button 
            onClick={handleClearCart}
            style={styles.clearButton}
          >
            Clear Cart
          </button>
        </div>
      </div>
      
      {showCheckout && (
        <Checkout onClose={() => setShowCheckout(false)} />
      )}
    </>
  );
};

const styles = {
  cart: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  emptyCart: {
    textAlign: 'center',
    padding: 40,
    color: '#666',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 18,
    margin: '0 0 5px 0',
  },
  emptySubtext: {
    fontSize: 14,
    margin: 0,
  },
  items: {
    flex: 1,
    maxHeight: 400,
    overflowY: 'auto',
    marginBottom: 20,
  },
  item: {
    display: 'flex',
    gap: 10,
    padding: 15,
    borderBottom: '1px solid #eee',
  },
  itemImage: {
    width: 60,
    height: 60,
    objectFit: 'contain',
    borderRadius: 4,
  },
  itemDetails: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 14,
    margin: '0 0 5px 0',
    fontWeight: 500,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 600,
    color: '#007bff',
    margin: '0 0 10px 0',
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  quantityButton: {
    width: 30,
    height: 30,
    border: '1px solid #ddd',
    backgroundColor: 'white',
    borderRadius: 4,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontSize: 16,
    fontWeight: 500,
    minWidth: 20,
    textAlign: 'center',
  },
  removeButton: {
    fontSize: 12,
    color: '#dc3545',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
  footer: {
    borderTop: '2px solid #eee',
    paddingTop: 15,
  },
  total: {
    fontSize: 18,
    marginBottom: 15,
    textAlign: 'center',
  },
  checkoutButton: {
    width: '100%',
    padding: 12,
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    fontSize: 16,
    fontWeight: 500,
    cursor: 'pointer',
    marginBottom: 10,
  },
  clearButton: {
    width: '100%',
    padding: 8,
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    fontSize: 14,
    cursor: 'pointer',
  },
};

export default Cart;