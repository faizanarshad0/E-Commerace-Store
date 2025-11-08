import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const LanguageCurrencySelector = () => {
  const { i18n, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [currency, setCurrency] = useState(localStorage.getItem('currency') || 'USD');

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
  ];

  const currencies = [
    { code: 'USD', symbol: '$', rate: 1 },
    { code: 'EUR', symbol: '€', rate: 0.85 },
    { code: 'GBP', symbol: '£', rate: 0.73 },
    { code: 'JPY', symbol: '¥', rate: 110 },
  ];

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];
  const currentCurrency = currencies.find(curr => curr.code === currency) || currencies[0];

  const changeLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('language', langCode);
    setIsOpen(false);
  };

  const changeCurrency = (currencyCode) => {
    setCurrency(currencyCode);
    localStorage.setItem('currency', currencyCode);
    // Dispatch custom event for currency change
    window.dispatchEvent(new CustomEvent('currencyChange', { 
      detail: { currency: currencyCode } 
    }));
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        style={styles.triggerButton}
        title="Language & Currency Settings"
      >
        {currentLanguage.flag} {currentCurrency.symbol}
      </button>
    );
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3 style={styles.title}>Language & Currency</h3>
          <button onClick={() => setIsOpen(false)} style={styles.closeButton}>
            ×
          </button>
        </div>

        <div style={styles.content}>
          {/* Language Selection */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>Language</h4>
            <div style={styles.optionsGrid}>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  style={{
                    ...styles.optionButton,
                    ...(i18n.language === lang.code ? styles.activeOption : {}),
                  }}
                >
                  <span style={styles.flag}>{lang.flag}</span>
                  <span>{lang.name}</span>
                  {i18n.language === lang.code && (
                    <span style={styles.checkmark}>✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Currency Selection */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>Currency</h4>
            <div style={styles.optionsGrid}>
              {currencies.map((curr) => (
                <button
                  key={curr.code}
                  onClick={() => changeCurrency(curr.code)}
                  style={{
                    ...styles.optionButton,
                    ...(currency === curr.code ? styles.activeOption : {}),
                  }}
                >
                  <span style={styles.currencySymbol}>{curr.symbol}</span>
                  <span>{curr.code}</span>
                  {currency === curr.code && (
                    <span style={styles.checkmark}>✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Exchange Rate Info */}
          <div style={styles.exchangeInfo}>
            <h4 style={styles.sectionTitle}>Exchange Rates</h4>
            <p style={styles.exchangeNote}>
              * Rates are approximate and for display purposes only
            </p>
            <div style={styles.ratesList}>
              {currencies.map((curr) => (
                <div key={curr.code} style={styles.rateItem}>
                  <span>1 USD = {curr.rate} {curr.code}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Currency conversion utility
export const convertPrice = (price, fromCurrency = 'USD', toCurrency = 'USD') => {
  const rates = {
    USD: 1,
    EUR: 0.85,
    GBP: 0.73,
    JPY: 110,
  };

  const usdPrice = price / rates[fromCurrency];
  return usdPrice * rates[toCurrency];
};

// Currency formatter utility
export const formatPrice = (price, currency = 'USD') => {
  const symbols = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
  };

  const convertedPrice = convertPrice(price, 'USD', currency);
  const symbol = symbols[currency] || '$';
  
  if (currency === 'JPY') {
    return `${symbol}${Math.round(convertedPrice)}`;
  }
  
  return `${symbol}${convertedPrice.toFixed(2)}`;
};

const styles = {
  triggerButton: {
    padding: '8px 12px',
    backgroundColor: 'transparent',
    border: '1px solid #ddd',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    gap: 5,
    color: '#333',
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
    maxWidth: 500,
    maxHeight: '80vh',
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
    fontSize: 20,
    color: '#333',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: 20,
    cursor: 'pointer',
    color: '#666',
  },
  content: {
    padding: 25,
    maxHeight: 'calc(80vh - 80px)',
    overflowY: 'auto',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    margin: '0 0 15px 0',
    fontSize: 16,
    color: '#333',
    fontWeight: 600,
  },
  optionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
    gap: 10,
  },
  optionButton: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    padding: 15,
    border: '2px solid #e9ecef',
    borderRadius: 8,
    backgroundColor: 'white',
    cursor: 'pointer',
    transition: 'all 0.2s',
    position: 'relative',
  },
  activeOption: {
    borderColor: '#007bff',
    backgroundColor: '#f8f9ff',
  },
  flag: {
    fontSize: 24,
  },
  currencySymbol: {
    fontSize: 24,
    fontWeight: 600,
  },
  checkmark: {
    position: 'absolute',
    top: 5,
    right: 5,
    color: '#28a745',
    fontSize: 16,
    fontWeight: 600,
  },
  exchangeInfo: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
  },
  exchangeNote: {
    fontSize: 12,
    color: '#666',
    margin: '0 0 10px 0',
    fontStyle: 'italic',
  },
  ratesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 5,
  },
  rateItem: {
    fontSize: 14,
    color: '#333',
  },
};

export default LanguageCurrencySelector;