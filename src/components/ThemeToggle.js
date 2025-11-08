import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

// Fallback motion component if framer-motion is not available
const motion = {
  button: ({ children, style, whileHover, whileTap, title, onClick, ...props }) => (
    <button 
      style={style} 
      title={title} 
      onClick={onClick} 
      className="motion-button"
      {...props}
    >
      {children}
    </button>
  ),
  div: ({ children, style, animate, transition, ...props }) => (
    <div style={style} className="motion-div theme-toggle-track" {...props}>
      {children}
    </div>
  ),
  span: ({ children, style, animate, transition, ...props }) => (
    <span style={style} className="motion-span" {...props}>
      {children}
    </span>
  ),
};

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      style={styles.container}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <motion.div
        style={{
          ...styles.track,
          backgroundColor: isDark ? '#4f46e5' : '#e5e7eb'
        }}
      >
        <motion.div
          style={{
            ...styles.thumb,
            transform: `translateX(${isDark ? 24 : 0}px) rotate(${isDark ? 180 : 0}deg)`
          }}
        >
          <motion.span
            style={{
              ...styles.sunIcon,
              opacity: isDark ? 0 : 1,
              transform: `scale(${isDark ? 0.5 : 1})`
            }}
          >
            ☀️
          </motion.span>
          <motion.span
            style={{
              ...styles.moonIcon,
              opacity: isDark ? 1 : 0,
              transform: `scale(${isDark ? 1 : 0.5})`
            }}
          >
            🌙
          </motion.span>
        </motion.div>
      </motion.div>
      
      <span style={styles.label}>
        {isDark ? 'Dark' : 'Light'} Mode
      </span>
    </motion.button>
  );
};

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '8px',
    transition: 'background-color 0.2s ease',
  },
  track: {
    width: '48px',
    height: '24px',
    borderRadius: '12px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    padding: '2px',
    transition: 'background-color 0.3s ease',
  },
  thumb: {
    width: '20px',
    height: '20px',
    backgroundColor: 'white',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  },
  sunIcon: {
    position: 'absolute',
    fontSize: '10px',
    transition: 'all 0.2s ease',
  },
  moonIcon: {
    position: 'absolute',
    fontSize: '10px',
    transition: 'all 0.2s ease',
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: 'inherit',
  },
};

export default ThemeToggle;