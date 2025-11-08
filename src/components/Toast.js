import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectNotifications,
  removeNotification,
} from '../features/notifications/notificationsSlice';

const Toast = () => {
  const notifications = useSelector(selectNotifications);
  const dispatch = useDispatch();

  useEffect(() => {
    notifications.forEach((notification) => {
      if (notification.duration > 0) {
        const timer = setTimeout(() => {
          dispatch(removeNotification(notification.id));
        }, notification.duration);

        return () => clearTimeout(timer);
      }
    });
  }, [notifications, dispatch]);

  if (notifications.length === 0) return null;

  return (
    <div style={styles.container}>
      {notifications.map((notification) => (
        <div
          key={notification.id}
          style={{
            ...styles.toast,
            ...styles[notification.type],
          }}
        >
          <span>{notification.message}</span>
          <button
            onClick={() => dispatch(removeNotification(notification.id))}
            style={styles.closeButton}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    top: 20,
    right: 20,
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  toast: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    borderRadius: 6,
    color: 'white',
    minWidth: 300,
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    animation: 'slideIn 0.3s ease-out',
  },
  success: {
    backgroundColor: '#28a745',
  },
  error: {
    backgroundColor: '#dc3545',
  },
  info: {
    backgroundColor: '#17a2b8',
  },
  warning: {
    backgroundColor: '#ffc107',
    color: '#212529',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    color: 'inherit',
    fontSize: 20,
    cursor: 'pointer',
    marginLeft: 10,
  },
};

// Add CSS animation
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(styleSheet);

export default Toast;