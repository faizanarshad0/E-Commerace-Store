import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { selectCartCount } from '../features/cart/cartSlice';
import { selectLoyaltyPoints } from '../features/loyalty/loyaltySlice';
import SmartSearch from './SmartSearch';
import ThemeToggle from './ThemeToggle';
import LanguageCurrencySelector from './LanguageCurrencySelector';

// Fallback motion components
const motion = {
  nav: ({ children, style, animate, transition, className, ...props }) => (
    <nav style={style} className={`motion-nav ${className || ''}`} {...props}>
      {children}
    </nav>
  ),
  div: ({ children, style, whileHover, whileTap, animate, transition, className, ...props }) => (
    <div style={style} className={`motion-div hover-lift ${className || ''}`} {...props}>
      {children}
    </div>
  ),
  a: ({ children, style, whileHover, whileTap, initial, animate, transition, ...props }) => (
    <a style={style} className="motion-link hover-scale" {...props}>
      {children}
    </a>
  ),
  button: ({ children, style, whileHover, whileTap, onClick, ...props }) => (
    <button style={style} onClick={onClick} className="motion-button hover-lift" {...props}>
      {children}
    </button>
  ),
};

const AnimatePresence = ({ children }) => <>{children}</>;

const StickyNavigation = ({ 
  onShowLoyalty, 
  onShowTracking, 
  onShowInvoice 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const { t } = useTranslation();
  const cartCount = useSelector(selectCartCount);
  const loyaltyPoints = useSelector(selectLoyaltyPoints);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home', icon: '🏠' },
    { label: 'Categories', href: '#categories', icon: '📂' },
    { label: 'Deals', href: '#deals', icon: '🔥' },
    { label: 'New Arrivals', href: '#new', icon: '✨' },
    { label: 'Support', href: '#support', icon: '💬' },
  ];

  return (
    <>
      <motion.nav
        style={{
          ...styles.navbar,
          ...(isScrolled ? styles.navbarScrolled : {})
        }}
        animate={{
          y: isScrolled ? 0 : 0,
          backdropFilter: isScrolled ? 'blur(20px)' : 'blur(10px)',
        }}
        transition={{ duration: 0.3 }}
        className="sticky-nav"
      >
        <div style={styles.container}>
          {/* Logo */}
          <motion.div 
            style={styles.logo}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span style={styles.logoIcon}>🛒</span>
            <span style={styles.logoText}>E-Commerce</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div style={styles.desktopNav}>
            <div style={styles.navLinks}>
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  style={styles.navLink}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span style={styles.navIcon}>{item.icon}</span>
                  {item.label}
                </motion.a>
              ))}
            </div>

            {/* Search Bar */}
            <div style={styles.searchContainer}>
              <SmartSearch />
            </div>

            {/* Action Buttons */}
            <div style={styles.actions}>
              <ThemeToggle />
              <LanguageCurrencySelector />
              
              <motion.button
                onClick={onShowLoyalty}
                style={styles.actionButton}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Loyalty Program"
              >
                <span style={styles.actionIcon}>⭐</span>
                <span style={styles.actionText}>{loyaltyPoints}</span>
              </motion.button>

              <motion.button
                onClick={onShowTracking}
                style={styles.actionButton}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Track Order"
              >
                <span style={styles.actionIcon}>🚚</span>
              </motion.button>

              <motion.button
                onClick={onShowInvoice}
                style={styles.actionButton}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Generate Invoice"
              >
                <span style={styles.actionIcon}>📄</span>
              </motion.button>

              <motion.div
                style={styles.cartBadge}
                whileHover={{ scale: 1.05 }}
                animate={{ 
                  scale: cartCount > 0 ? [1, 1.1, 1] : 1 
                }}
                transition={{ duration: 0.3 }}
              >
                <span style={styles.cartIcon}>🛒</span>
                <span style={styles.cartText}>{t('nav.cart')}</span>
                {cartCount > 0 && (
                  <motion.span
                    style={styles.cartCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    key={cartCount}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            style={styles.mobileMenuButton}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: isMenuOpen ? 45 : 0 }}
              style={styles.hamburgerLine}
            />
            <motion.div
              animate={{ opacity: isMenuOpen ? 0 : 1 }}
              style={styles.hamburgerLine}
            />
            <motion.div
              animate={{ rotate: isMenuOpen ? -45 : 0 }}
              style={styles.hamburgerLine}
            />
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              style={styles.mobileMenu}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div style={styles.mobileSearchContainer}>
                <SmartSearch />
              </div>
              
              <div style={styles.mobileNavLinks}>
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    style={styles.mobileNavLink}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span style={styles.navIcon}>{item.icon}</span>
                    {item.label}
                  </motion.a>
                ))}
              </div>

              <div style={styles.mobileActions}>
                <ThemeToggle />
                <LanguageCurrencySelector />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer to prevent content jump */}
      <div style={{ height: isScrolled ? '80px' : '120px' }} />
    </>
  );
};

const styles = {
  navbar: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
    zIndex: 1000,
    transition: 'all 0.3s ease',
  },
  navbarScrolled: {
    background: 'rgba(255, 255, 255, 0.98)',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '80px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    textDecoration: 'none',
  },
  logoIcon: {
    fontSize: '24px',
  },
  logoText: {
    fontSize: '20px',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #007bff, #0056b3)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  desktopNav: {
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
    flex: 1,
    justifyContent: 'space-between',
    marginLeft: '40px',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    textDecoration: 'none',
    color: '#495057',
    fontSize: '14px',
    fontWeight: '500',
    padding: '8px 12px',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
  },
  navIcon: {
    fontSize: '16px',
  },
  searchContainer: {
    flex: 1,
    maxWidth: '400px',
    margin: '0 20px',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  actionButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 12px',
    background: 'rgba(0, 123, 255, 0.1)',
    border: '1px solid rgba(0, 123, 255, 0.2)',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    color: '#007bff',
    transition: 'all 0.2s ease',
  },
  actionIcon: {
    fontSize: '16px',
  },
  actionText: {
    fontSize: '12px',
  },
  cartBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    background: 'linear-gradient(135deg, #007bff, #0056b3)',
    color: 'white',
    borderRadius: '25px',
    cursor: 'pointer',
    position: 'relative',
    fontSize: '14px',
    fontWeight: '600',
  },
  cartIcon: {
    fontSize: '16px',
  },
  cartText: {
    fontSize: '14px',
  },
  cartCount: {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    background: '#dc3545',
    color: 'white',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '10px',
    fontWeight: '700',
  },
  mobileMenuButton: {
    display: 'none',
    flexDirection: 'column',
    gap: '4px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '8px',
  },
  hamburgerLine: {
    width: '24px',
    height: '2px',
    background: '#495057',
    borderRadius: '2px',
    transformOrigin: 'center',
  },
  mobileMenu: {
    background: 'white',
    borderTop: '1px solid rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
  },
  mobileSearchContainer: {
    padding: '20px',
  },
  mobileNavLinks: {
    display: 'flex',
    flexDirection: 'column',
  },
  mobileNavLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px 20px',
    textDecoration: 'none',
    color: '#495057',
    fontSize: '16px',
    fontWeight: '500',
    borderBottom: '1px solid #f8f9fa',
  },
  mobileActions: {
    display: 'flex',
    justifyContent: 'space-around',
    padding: '20px',
    borderTop: '1px solid #f8f9fa',
  },
};

// Add responsive styles
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @media (max-width: 768px) {
    .sticky-nav .desktop-nav {
      display: none !important;
    }
    
    .sticky-nav .mobile-menu-button {
      display: flex !important;
    }
  }
  
  @media (min-width: 769px) {
    .sticky-nav .mobile-menu-button {
      display: none !important;
    }
  }
`;
document.head.appendChild(styleSheet);

export default StickyNavigation;