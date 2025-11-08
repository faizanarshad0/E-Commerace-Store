import React, { useState } from 'react';

const AnimatedButton = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'medium',
  loading = false,
  disabled = false,
  icon = null,
  animation = 'hover-lift',
  ...props 
}) => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = (e) => {
    if (disabled || loading) return;
    
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 200);
    
    if (onClick) {
      onClick(e);
    }
  };

  const getVariantStyles = () => {
    const variants = {
      primary: {
        background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
        color: '#ffffff',
        border: 'none',
      },
      secondary: {
        background: 'linear-gradient(135deg, #6c757d 0%, #495057 100%)',
        color: '#ffffff',
        border: 'none',
      },
      success: {
        background: 'linear-gradient(135deg, #28a745 0%, #1e7e34 100%)',
        color: '#ffffff',
        border: 'none',
      },
      danger: {
        background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
        color: '#ffffff',
        border: 'none',
      },
      warning: {
        background: 'linear-gradient(135deg, #ffc107 0%, #e0a800 100%)',
        color: '#212529',
        border: 'none',
      },
      outline: {
        background: 'transparent',
        color: '#007bff',
        border: '2px solid #007bff',
      },
      ghost: {
        background: 'rgba(0, 123, 255, 0.1)',
        color: '#007bff',
        border: '1px solid rgba(0, 123, 255, 0.2)',
      },
    };
    return variants[variant] || variants.primary;
  };

  const getSizeStyles = () => {
    const sizes = {
      small: {
        padding: '0.5rem 1rem',
        fontSize: '0.75rem',
        minHeight: '32px',
      },
      medium: {
        padding: '0.75rem 1.5rem',
        fontSize: '0.875rem',
        minHeight: '40px',
      },
      large: {
        padding: '1rem 2rem',
        fontSize: '1rem',
        minHeight: '48px',
      },
    };
    return sizes[size] || sizes.medium;
  };

  const getAnimationClass = () => {
    const animations = {
      'hover-lift': 'hover-lift',
      'hover-scale': 'hover-scale',
      'hover-glow': 'hover-glow',
      'pulse': 'animate-pulse',
      'bounce': 'animate-bounce',
    };
    return animations[animation] || '';
  };

  const buttonStyles = {
    ...styles.base,
    ...getVariantStyles(),
    ...getSizeStyles(),
    ...(disabled && styles.disabled),
    ...(isClicked && styles.clicked),
  };

  return (
    <button
      {...props}
      onClick={handleClick}
      disabled={disabled || loading}
      className={`animated-button ${getAnimationClass()}`}
      style={buttonStyles}
    >
      <span style={styles.content}>
        {loading && (
          <span style={styles.spinner}>
            <div style={styles.spinnerIcon}></div>
          </span>
        )}
        {icon && !loading && (
          <span style={styles.icon}>{icon}</span>
        )}
        <span style={{opacity: loading ? 0.7 : 1}}>
          {children}
        </span>
      </span>
      
      {/* Ripple effect */}
      <span style={styles.ripple}></span>
    </button>
  );
};

const styles = {
  base: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 500,
    lineHeight: 1,
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    textDecoration: 'none',
    overflow: 'hidden',
    userSelect: 'none',
    outline: 'none',
    fontFamily: 'inherit',
  },
  content: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    position: 'relative',
    zIndex: 1,
  },
  icon: {
    display: 'flex',
    alignItems: 'center',
  },
  spinner: {
    display: 'flex',
    alignItems: 'center',
  },
  spinnerIcon: {
    width: '16px',
    height: '16px',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderTop: '2px solid currentColor',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  disabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
    transform: 'none !important',
  },
  clicked: {
    transform: 'scale(0.98)',
  },
  ripple: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
    transform: 'scale(0)',
    borderRadius: 'inherit',
    pointerEvents: 'none',
  },
};

// Add CSS for enhanced animations
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  .animated-button:hover .ripple {
    animation: ripple 0.6s ease-out;
  }
  
  .animated-button:active {
    transform: scale(0.98);
  }
  
  .animated-button.hover-lift:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  }
  
  .animated-button.hover-scale:hover {
    transform: scale(1.05);
  }
  
  .animated-button.hover-glow:hover {
    box-shadow: 0 0 20px rgba(0, 123, 255, 0.5);
  }
  
  @keyframes ripple {
    0% {
      transform: scale(0);
      opacity: 1;
    }
    100% {
      transform: scale(2);
      opacity: 0;
    }
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(styleSheet);

export default AnimatedButton;