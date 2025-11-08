import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import SearchAndFilters from './components/SearchAndFilters';
import Toast from './components/Toast';
import AIChatbot from './components/AIChatbot';
import PersonalizedFeed from './components/PersonalizedFeed';
import DeliveryTracking from './components/DeliveryTracking';
import InvoiceGenerator from './components/InvoiceGenerator';
import LoyaltyDashboard from './components/LoyaltyDashboard';
import LanguageCurrencySelector from './components/LanguageCurrencySelector';
import SimpleChatWidget from './components/SimpleChatWidget';
import RecentlyViewed from './components/RecentlyViewed';
import { selectCartCount } from './features/cart/cartSlice';
import { selectLoyaltyPoints } from './features/loyalty/loyaltySlice';
import { selectWishlistCount } from './features/wishlist/wishlistSlice';
import './i18n';

const App = () => {
  const { t } = useTranslation();
  const cartCount = useSelector(selectCartCount);
  const loyaltyPoints = useSelector(selectLoyaltyPoints);
  const wishlistCount = useSelector(selectWishlistCount);
  
  const [showDeliveryTracking, setShowDeliveryTracking] = useState(false);
  const [showInvoiceGenerator, setShowInvoiceGenerator] = useState(false);
  const [showLoyaltyDashboard, setShowLoyaltyDashboard] = useState(false);

  return (
    <div style={styles.app}>
      <Toast />
      <header style={styles.header} className="header animate-slideInLeft">
        <h1 style={styles.title} className="gradient-text">
          🛒 E-Commerce Store
        </h1>
        
        <div style={styles.headerActions} className="animate-slideInRight">
          <LanguageCurrencySelector />
          
          <button
            onClick={() => setShowLoyaltyDashboard(true)}
            style={styles.loyaltyButton}
            className="interactive-element hover-lift"
            title="Loyalty Program"
          >
            ⭐ {loyaltyPoints} pts
          </button>
          
          <button
            onClick={() => setShowDeliveryTracking(true)}
            style={styles.trackingButton}
            className="interactive-element hover-lift"
            title="Track Order"
          >
            🚚 Track
          </button>
          
          <button
            onClick={() => setShowInvoiceGenerator(true)}
            style={styles.invoiceButton}
            className="interactive-element hover-lift"
            title="Generate Invoice"
          >
            📄 Invoice
          </button>
          
          <div style={styles.cartBadge} className="badge animate-pulse">
            {t('nav.cart')} ({cartCount})
          </div>
          
          {wishlistCount > 0 && (
            <div style={styles.wishlistBadge} className="badge">
              ❤️ Wishlist ({wishlistCount})
            </div>
          )}
        </div>
      </header>
      
      <div style={styles.container}>
        <div style={styles.mainContent}>
          <SearchAndFilters />
          <RecentlyViewed />
          <PersonalizedFeed />
          <ProductList />
        </div>
        
        <aside style={styles.sidebar}>
          <div style={styles.stickyCart}>
            <h2 style={styles.cartTitle}>{t('cart.title')}</h2>
            <Cart />
          </div>
        </aside>
      </div>
      
      <AIChatbot />
      <SimpleChatWidget />
      
      {showDeliveryTracking && (
        <DeliveryTracking onClose={() => setShowDeliveryTracking(false)} />
      )}
      
      {showInvoiceGenerator && (
        <InvoiceGenerator onClose={() => setShowInvoiceGenerator(false)} />
      )}
      
      {showLoyaltyDashboard && (
        <LoyaltyDashboard onClose={() => setShowLoyaltyDashboard(false)} />
      )}
    </div>
  );
};

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  header: {
    background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,249,250,0.95) 100%)',
    backdropFilter: 'blur(10px)',
    padding: '15px 20px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    border: '1px solid rgba(255,255,255,0.2)',
  },
  title: {
    margin: 0,
    fontSize: 28,
    fontWeight: 700,
    letterSpacing: '-0.5px',
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: 15,
  },
  loyaltyButton: {
    padding: '10px 16px',
    background: 'linear-gradient(135deg, #ffc107 0%, #e0a800 100%)',
    color: '#212529',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 600,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 4px 15px rgba(255, 193, 7, 0.3)',
  },
  trackingButton: {
    padding: '10px 16px',
    background: 'linear-gradient(135deg, #28a745 0%, #1e7e34 100%)',
    color: 'white',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 600,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)',
  },
  invoiceButton: {
    padding: '10px 16px',
    background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
    color: 'white',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 600,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 4px 15px rgba(220, 53, 69, 0.3)',
  },
  cartBadge: {
    background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
    color: 'white',
    padding: '10px 20px',
    borderRadius: 25,
    fontSize: 14,
    fontWeight: 600,
    boxShadow: '0 4px 15px rgba(0, 123, 255, 0.3)',
    position: 'relative',
    overflow: 'hidden',
  },
  container: {
    display: 'flex',
    gap: 20,
    padding: 20,
    maxWidth: 1400,
    margin: '0 auto',
  },
  mainContent: {
    flex: 1,
    minWidth: 0,
  },
  sidebar: {
    width: 350,
    flexShrink: 0,
  },
  stickyCart: {
    position: 'sticky',
    top: 100,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  cartTitle: {
    margin: '0 0 15px 0',
    fontSize: 18,
    color: '#333',
  },
  wishlistBadge: {
    background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
    color: 'white',
    padding: '8px 16px',
    borderRadius: 20,
    fontSize: 14,
    fontWeight: 500,
    boxShadow: '0 4px 15px rgba(220, 53, 69, 0.3)',
  },
};

export default App;