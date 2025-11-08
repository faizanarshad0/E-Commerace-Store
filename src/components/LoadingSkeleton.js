import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div style={styles.grid}>
      {Array.from({ length: 8 }).map((_, index) => (
        <div 
          key={index} 
          style={{
            ...styles.card,
            animationDelay: `${index * 0.1}s`
          }}
          className="animate-fadeIn"
        >
          <div style={styles.imageSkeleton} className="skeleton-loading"></div>
          <div style={styles.content}>
            <div style={styles.titleSkeleton} className="skeleton-loading"></div>
            <div style={styles.descriptionSkeleton} className="skeleton-loading"></div>
            <div style={styles.ratingSkeleton}>
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} style={styles.starSkeleton} className="skeleton-loading"></div>
              ))}
            </div>
            <div style={styles.priceContainer}>
              <div style={styles.priceSkeleton} className="skeleton-loading"></div>
              <div style={styles.originalPriceSkeleton} className="skeleton-loading"></div>
            </div>
            <div style={styles.buttonSkeleton} className="skeleton-loading"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: 20,
  },
  card: {
    border: '1px solid rgba(0,0,0,0.08)',
    borderRadius: 16,
    padding: 0,
    backgroundColor: 'white',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    overflow: 'hidden',
    height: '400px',
    display: 'flex',
    flexDirection: 'column',
  },
  imageSkeleton: {
    height: 200,
    backgroundColor: '#f0f0f0',
    marginBottom: 0,
  },
  content: {
    padding: 15,
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  titleSkeleton: {
    height: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    width: '90%',
  },
  descriptionSkeleton: {
    height: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    width: '70%',
  },
  ratingSkeleton: {
    display: 'flex',
    gap: 4,
    marginBottom: 5,
  },
  starSkeleton: {
    width: 14,
    height: 14,
    backgroundColor: '#f0f0f0',
    borderRadius: 2,
  },
  priceContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  priceSkeleton: {
    height: 18,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    width: '60px',
  },
  originalPriceSkeleton: {
    height: 14,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    width: '50px',
  },
  buttonSkeleton: {
    height: 40,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginTop: 'auto',
  },
};

// Add CSS animation
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes pulse {
    0% { opacity: 1; }
    50% { opacity: 0.5; }
    100% { opacity: 1; }
  }
`;
document.head.appendChild(styleSheet);

export default LoadingSkeleton;