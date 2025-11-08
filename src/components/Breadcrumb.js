import React from 'react';

// Fallback motion component
const motion = {
  nav: ({ children, style, initial, animate, transition, ...props }) => (
    <nav style={style} className="motion-nav animate-fadeIn" {...props}>
      {children}
    </nav>
  ),
  li: ({ children, style, initial, animate, transition, ...props }) => (
    <li style={style} className="motion-li animate-slideInLeft" {...props}>
      {children}
    </li>
  ),
  a: ({ children, style, whileHover, onClick, href, ...props }) => (
    <a 
      style={style} 
      href={href}
      onClick={onClick}
      className="motion-link hover-scale"
      {...props}
    >
      {children}
    </a>
  ),
};

const Breadcrumb = ({ items = [] }) => {
  if (!items.length) return null;

  return (
    <motion.nav
      style={styles.container}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <ol style={styles.breadcrumbList}>
        {items.map((item, index) => (
          <motion.li
            key={index}
            style={styles.breadcrumbItem}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {index < items.length - 1 ? (
              <>
                <motion.a
                  href={item.href || '#'}
                  style={styles.breadcrumbLink}
                  whileHover={{ color: '#007bff' }}
                  onClick={(e) => {
                    if (item.onClick) {
                      e.preventDefault();
                      item.onClick();
                    }
                  }}
                >
                  {item.icon && (
                    <span style={styles.breadcrumbIcon}>{item.icon}</span>
                  )}
                  {item.label}
                </motion.a>
                <span style={styles.separator}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M6.776 1.553a.5.5 0 0 1 .671.223l3 6a.5.5 0 0 1 0 .448l-3 6a.5.5 0 1 1-.894-.448L9.44 8 6.553 2.224a.5.5 0 0 1 .223-.671z"/>
                  </svg>
                </span>
              </>
            ) : (
              <span style={styles.breadcrumbCurrent}>
                {item.icon && (
                  <span style={styles.breadcrumbIcon}>{item.icon}</span>
                )}
                {item.label}
              </span>
            )}
          </motion.li>
        ))}
      </ol>
    </motion.nav>
  );
};

const styles = {
  container: {
    padding: '12px 0',
    marginBottom: '20px',
  },
  breadcrumbList: {
    display: 'flex',
    alignItems: 'center',
    listStyle: 'none',
    margin: 0,
    padding: 0,
    flexWrap: 'wrap',
    gap: '4px',
  },
  breadcrumbItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  breadcrumbLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    textDecoration: 'none',
    color: '#6c757d',
    fontSize: '14px',
    fontWeight: '500',
    padding: '4px 8px',
    borderRadius: '4px',
    transition: 'all 0.2s ease',
  },
  breadcrumbCurrent: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: '#495057',
    fontSize: '14px',
    fontWeight: '600',
    padding: '4px 8px',
  },
  breadcrumbIcon: {
    fontSize: '14px',
  },
  separator: {
    color: '#adb5bd',
    fontSize: '12px',
    display: 'flex',
    alignItems: 'center',
  },
};

export default Breadcrumb;