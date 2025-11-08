import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useGetProductsQuery } from '../services/productsApi';
import { setSearchTerm } from '../features/filters/filtersSlice';
import { addViewedProduct } from '../features/recommendations/recommendationsSlice';

// Fallback motion components
const motion = {
  div: ({ children, style, initial, animate, exit, transition, ...props }) => (
    <div style={style} className="motion-div animate-fadeIn" {...props}>
      {children}
    </div>
  ),
};

const AnimatePresence = ({ children }) => <>{children}</>;

// Simple fuzzy search fallback
class SimpleFuzzySearch {
  constructor(items, options) {
    this.items = items;
    this.keys = options.keys || [];
  }

  search(query) {
    if (!query || query.length < 2) return [];
    
    const results = this.items.filter(item => {
      return this.keys.some(key => {
        const value = this.getNestedValue(item, key.name || key);
        return value && value.toLowerCase().includes(query.toLowerCase());
      });
    }).map(item => ({ item, score: 0 }));

    return results.slice(0, 8);
  }

  getNestedValue(obj, path) {
    return path.split('.').reduce((current, key) => current && current[key], obj);
  }
}

const SmartSearch = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isVoiceSearch, setIsVoiceSearch] = useState(false);
  
  const searchRef = useRef(null);
  const dispatch = useDispatch();
  const { data: products } = useGetProductsQuery();

  // Fuse.js configuration for fuzzy search
  const fuseOptions = {
    keys: [
      { name: 'title', weight: 0.7 },
      { name: 'category', weight: 0.2 },
      { name: 'description', weight: 0.1 }
    ],
    threshold: 0.3,
    includeScore: true,
    minMatchCharLength: 2,
  };

  const fuse = products ? new SimpleFuzzySearch(products, fuseOptions) : null;

  useEffect(() => {
    if (query.length >= 2 && products) {
      const results = fuse.search(query);
      const suggestions = results.slice(0, 8).map(result => ({
        ...result.item,
        score: result.score
      }));
      setSuggestions(suggestions);
      setIsOpen(true);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
    setSelectedIndex(-1);
  }, [query, products]);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSuggestionClick = (product) => {
    setQuery(product.title);
    dispatch(setSearchTerm(product.title));
    dispatch(addViewedProduct(product));
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSuggestionClick(suggestions[selectedIndex]);
        } else {
          dispatch(setSearchTerm(query));
          setIsOpen(false);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSelectedIndex(-1);
        break;
    }
  };

  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('Voice search is not supported in your browser');
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    setIsVoiceSearch(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      dispatch(setSearchTerm(transcript));
      setIsVoiceSearch(false);
    };

    recognition.onerror = () => {
      setIsVoiceSearch(false);
    };

    recognition.onend = () => {
      setIsVoiceSearch(false);
    };

    recognition.start();
  };

  const highlightMatch = (text, query) => {
    if (!query) return text;
    
    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} style={styles.highlight}>{part}</mark>
      ) : part
    );
  };

  const getPopularSearches = () => [
    'Electronics', 'Clothing', 'Jewelry', 'Men\'s Fashion', 'Women\'s Fashion'
  ];

  return (
    <div style={styles.container} ref={searchRef}>
      <div style={styles.searchBox}>
        <div style={styles.inputContainer}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => query.length >= 2 && setIsOpen(true)}
            placeholder="Search products, brands, categories..."
            style={styles.input}
            className="search-input"
          />
          
          <div style={styles.inputActions}>
            {query && (
              <button
                onClick={() => {
                  setQuery('');
                  dispatch(setSearchTerm(''));
                  setIsOpen(false);
                }}
                style={styles.clearButton}
              >
                ✕
              </button>
            )}
            
            <button
              onClick={handleVoiceSearch}
              style={{
                ...styles.voiceButton,
                ...(isVoiceSearch ? styles.voiceActive : {})
              }}
              title="Voice Search"
            >
              {isVoiceSearch ? '🎤' : '🎙️'}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              style={styles.dropdown}
            >
              {suggestions.length > 0 ? (
                <>
                  <div style={styles.sectionTitle}>Products</div>
                  {suggestions.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      style={{
                        ...styles.suggestion,
                        ...(selectedIndex === index ? styles.suggestionActive : {})
                      }}
                      onClick={() => handleSuggestionClick(product)}
                      onMouseEnter={() => setSelectedIndex(index)}
                    >
                      <img 
                        src={product.image} 
                        alt={product.title}
                        style={styles.suggestionImage}
                      />
                      <div style={styles.suggestionContent}>
                        <div style={styles.suggestionTitle}>
                          {highlightMatch(product.title.substring(0, 50), query)}
                        </div>
                        <div style={styles.suggestionMeta}>
                          <span style={styles.suggestionCategory}>
                            {product.category}
                          </span>
                          <span style={styles.suggestionPrice}>
                            ${product.price.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </>
              ) : query.length >= 2 ? (
                <div style={styles.noResults}>
                  <span>No products found for "{query}"</span>
                  <div style={styles.popularSearches}>
                    <div style={styles.sectionTitle}>Popular Searches</div>
                    {getPopularSearches().map((term, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setQuery(term);
                          dispatch(setSearchTerm(term));
                          setIsOpen(false);
                        }}
                        style={styles.popularSearch}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={styles.recentSearches}>
                  <div style={styles.sectionTitle}>Popular Categories</div>
                  {getPopularSearches().map((term, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setQuery(term);
                        dispatch(setSearchTerm(term));
                        setIsOpen(false);
                      }}
                      style={styles.recentSearch}
                    >
                      <span style={styles.recentIcon}>🔥</span>
                      {term}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const styles = {
  container: {
    position: 'relative',
    width: '100%',
    maxWidth: '600px',
  },
  searchBox: {
    position: 'relative',
  },
  inputContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    background: 'white',
    borderRadius: '12px',
    border: '2px solid #e9ecef',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  },
  searchIcon: {
    padding: '0 15px',
    fontSize: '18px',
    color: '#6c757d',
  },
  input: {
    flex: 1,
    padding: '15px 0',
    border: 'none',
    outline: 'none',
    fontSize: '16px',
    background: 'transparent',
  },
  inputActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '0 15px',
  },
  clearButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#6c757d',
    fontSize: '14px',
    padding: '4px',
    borderRadius: '50%',
    transition: 'all 0.2s ease',
  },
  voiceButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '18px',
    padding: '8px',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
  },
  voiceActive: {
    background: '#ff4757',
    animation: 'pulse 1s infinite',
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    background: 'white',
    borderRadius: '12px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
    border: '1px solid #e9ecef',
    maxHeight: '400px',
    overflowY: 'auto',
    zIndex: 1000,
    marginTop: '8px',
  },
  sectionTitle: {
    padding: '12px 16px 8px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#6c757d',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  suggestion: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    borderBottom: '1px solid #f8f9fa',
  },
  suggestionActive: {
    background: '#f8f9ff',
    borderLeft: '3px solid #007bff',
  },
  suggestionImage: {
    width: '40px',
    height: '40px',
    objectFit: 'contain',
    borderRadius: '6px',
    marginRight: '12px',
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionTitle: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#212529',
    marginBottom: '4px',
  },
  suggestionMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  suggestionCategory: {
    fontSize: '12px',
    color: '#6c757d',
    textTransform: 'capitalize',
  },
  suggestionPrice: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#007bff',
  },
  highlight: {
    background: '#fff3cd',
    padding: '1px 2px',
    borderRadius: '2px',
  },
  noResults: {
    padding: '20px 16px',
    textAlign: 'center',
    color: '#6c757d',
  },
  popularSearches: {
    marginTop: '16px',
  },
  popularSearch: {
    display: 'inline-block',
    margin: '4px',
    padding: '6px 12px',
    background: '#f8f9fa',
    border: '1px solid #e9ecef',
    borderRadius: '20px',
    fontSize: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  recentSearches: {
    padding: '8px 0',
  },
  recentSearch: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    padding: '10px 16px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#495057',
    transition: 'all 0.2s ease',
  },
  recentIcon: {
    marginRight: '12px',
    fontSize: '16px',
  },
};

export default SmartSearch;