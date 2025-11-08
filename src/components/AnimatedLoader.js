import React from 'react';

const AnimatedLoader = ({ type = 'spinner', size = 'medium', color = '#007bff' }) => {
  const getSize = () => {
    switch (size) {
      case 'small': return 20;
      case 'large': return 60;
      default: return 40;
    }
  };

  const loaderSize = getSize();

  const SpinnerLoader = () => (
    <div style={{...styles.spinner, width: loaderSize, height: loaderSize, borderColor: `${color}20`, borderTopColor: color}} />
  );

  const DotsLoader = () => (
    <div style={styles.dotsContainer}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            ...styles.dot,
            backgroundColor: color,
            animationDelay: `${i * 0.1}s`,
            width: loaderSize / 4,
            height: loaderSize / 4,
          }}
        />
      ))}
    </div>
  );

  const PulseLoader = () => (
    <div style={{...styles.pulse, width: loaderSize, height: loaderSize, backgroundColor: color}} />
  );

  const WaveLoader = () => (
    <div style={styles.waveContainer}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            ...styles.wave,
            backgroundColor: color,
            animationDelay: `${i * 0.1}s`,
            width: loaderSize / 8,
            height: loaderSize,
          }}
        />
      ))}
    </div>
  );

  const BouncingBallLoader = () => (
    <div style={styles.bouncingBallContainer}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            ...styles.bouncingBall,
            backgroundColor: color,
            animationDelay: `${i * 0.2}s`,
            width: loaderSize / 3,
            height: loaderSize / 3,
          }}
        />
      ))}
    </div>
  );

  const renderLoader = () => {
    switch (type) {
      case 'dots': return <DotsLoader />;
      case 'pulse': return <PulseLoader />;
      case 'wave': return <WaveLoader />;
      case 'bouncing': return <BouncingBallLoader />;
      default: return <SpinnerLoader />;
    }
  };

  return (
    <div style={styles.container}>
      {renderLoader()}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  spinner: {
    border: '3px solid',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  dotsContainer: {
    display: 'flex',
    gap: '4px',
  },
  dot: {
    borderRadius: '50%',
    animation: 'bounce 1.4s ease-in-out infinite both',
  },
  pulse: {
    borderRadius: '50%',
    animation: 'pulse 1.5s ease-in-out infinite',
  },
  waveContainer: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '2px',
  },
  wave: {
    animation: 'wave 1.2s ease-in-out infinite',
  },
  bouncingBallContainer: {
    display: 'flex',
    gap: '4px',
  },
  bouncingBall: {
    borderRadius: '50%',
    animation: 'bouncingBall 0.6s ease-in-out infinite alternate',
  },
};

// Add CSS animations
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  @keyframes bounce {
    0%, 80%, 100% { 
      transform: scale(0);
    } 
    40% { 
      transform: scale(1);
    }
  }
  
  @keyframes pulse {
    0% {
      transform: scale(0);
      opacity: 1;
    }
    100% {
      transform: scale(1);
      opacity: 0;
    }
  }
  
  @keyframes wave {
    0%, 40%, 100% {
      transform: scaleY(0.4);
    }
    20% {
      transform: scaleY(1);
    }
  }
  
  @keyframes bouncingBall {
    0% {
      transform: translateY(0);
    }
    100% {
      transform: translateY(-20px);
    }
  }
`;
document.head.appendChild(styleSheet);

export default AnimatedLoader;