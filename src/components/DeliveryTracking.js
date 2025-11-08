import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addNotification } from '../features/notifications/notificationsSlice';
import { selectOrders, selectCurrentOrder, setCurrentOrder, updateDeliveryLocation } from '../features/orders/ordersSlice';

const DeliveryTracking = ({ onClose }) => {
  const dispatch = useDispatch();
  const orders = useSelector(selectOrders);
  const currentOrder = useSelector(selectCurrentOrder);
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [liveLocation, setLiveLocation] = useState({
    lat: 24.8607 + (Math.random() - 0.5) * 0.1, // Karachi coordinates with variation
    lng: 67.0011 + (Math.random() - 0.5) * 0.1,
    address: 'En route to delivery location',
  });

  // Set default order if available
  useEffect(() => {
    if (orders.length > 0 && !selectedOrderId) {
      const latestOrder = orders[0];
      setSelectedOrderId(latestOrder.id);
      dispatch(setCurrentOrder(latestOrder.id));
    }
  }, [orders, selectedOrderId, dispatch]);

  // Simulate real-time location updates
  useEffect(() => {
    if (!currentOrder) return;

    const interval = setInterval(() => {
      const newLocation = {
        lat: 24.8607 + (Math.random() - 0.5) * 0.1,
        lng: 67.0011 + (Math.random() - 0.5) * 0.1,
        address: getRandomLocation(),
      };
      
      setLiveLocation(newLocation);
      
      // Update order location in store
      dispatch(updateDeliveryLocation({
        orderId: currentOrder.id,
        location: newLocation.address,
      }));
    }, 8000); // Update every 8 seconds

    return () => clearInterval(interval);
  }, [currentOrder, dispatch]);

  const getRandomLocation = () => {
    const locations = [
      'گلشن اقبال، کراچی (Gulshan-e-Iqbal, Karachi)',
      'ڈیفنس ہاؤسنگ اتھارٹی، کراچی (DHA, Karachi)', 
      'کلفٹن بلاک 2، کراچی (Clifton Block 2, Karachi)',
      'نارتھ نذیم آباد، کراچی (North Nazimabad, Karachi)',
      'جوہر ٹاؤن، لاہور (Johar Town, Lahore)',
      'ماڈل ٹاؤن، لاہور (Model Town, Lahore)',
      'ایف سیون سیکٹر، اسلام آباد (F-7 Sector, Islamabad)',
      'بلیو ایریا، اسلام آباد (Blue Area, Islamabad)',
      'صدر ٹاؤن، کراچی (Saddar Town, Karachi)',
      'ملیر کینٹونمنٹ، کراچی (Malir Cantonment, Karachi)',
      'بحریہ ٹاؤن، لاہور (Bahria Town, Lahore)',
      'ایمپی سی ایچ ایس، کراچی (PECHS, Karachi)',
      'ایف بی ایریا، کراچی (FB Area, Karachi)',
      'والٹن کینٹ، لاہور (Walton Cantt, Lahore)',
      'جی نائن، اسلام آباد (G-9, Islamabad)'
    ];
    return locations[Math.floor(Math.random() * locations.length)];
  };

  const handleOrderSelect = (orderId) => {
    setSelectedOrderId(orderId);
    dispatch(setCurrentOrder(orderId));
  };

  const getStatusIcon = (status, completed, current) => {
    if (completed) return '✅';
    if (current) return '🚚';
    return '⏳';
  };

  const getStatusColor = (completed, current) => {
    if (completed) return '#28a745';
    if (current) return '#007bff';
    return '#6c757d';
  };

  const handleCallDriver = () => {
    if (currentOrder) {
      dispatch(addNotification({
        type: 'info',
        message: `Calling ${currentOrder.deliveryPersonnel.name} at ${currentOrder.deliveryPersonnel.phone}...`,
        duration: 3000,
      }));
    }
  };

  const handleReportIssue = () => {
    const issueTypes = [
      'Delivery Delay',
      'Wrong Address',
      'Package Damaged',
      'Driver Not Responding',
      'Other Issue'
    ];
    
    const issue = prompt(`Select issue type:\n${issueTypes.map((type, i) => `${i + 1}. ${type}`).join('\n')}\n\nEnter number (1-5):`);
    
    if (issue && issue >= 1 && issue <= 5) {
      const selectedIssue = issueTypes[parseInt(issue) - 1];
      const description = prompt(`Describe your issue with ${selectedIssue}:`);
      
      if (description) {
        dispatch(addNotification({
          type: 'success',
          message: `Issue reported: ${selectedIssue}. Customer service will contact you within 24 hours.`,
          duration: 5000,
        }));
        
        // Log issue for tracking
        console.log('Issue Reported:', {
          orderId: currentOrder?.id,
          issueType: selectedIssue,
          description: description,
          timestamp: new Date().toISOString()
        });
      }
    }
  };

  const handleShareTracking = () => {
    if (!currentOrder) return;
    
    const trackingUrl = `${window.location.origin}/track/${currentOrder.id}`;
    const shareText = `Track my order #${currentOrder.id}\nTracking Number: ${currentOrder.trackingNumber}\nEstimated Delivery: ${currentOrder.estimatedDelivery}\n\nTrack here: ${trackingUrl}`;
    
    // Try to use Web Share API if available
    if (navigator.share) {
      navigator.share({
        title: `Order Tracking - ${currentOrder.id}`,
        text: shareText,
        url: trackingUrl,
      })
      .then(() => {
        dispatch(addNotification({
          type: 'success',
          message: 'Tracking link shared successfully!',
          duration: 3000,
        }));
      })
      .catch((error) => {
        // Fallback to clipboard
        copyToClipboard(shareText);
      });
    } else {
      // Fallback to clipboard
      copyToClipboard(shareText);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        dispatch(addNotification({
          type: 'success',
          message: 'Tracking details copied to clipboard!',
          duration: 3000,
        }));
      })
      .catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        dispatch(addNotification({
          type: 'success',
          message: 'Tracking details copied!',
          duration: 3000,
        }));
      });
  };

  const handleReschedule = () => {
    if (!currentOrder) return;
    
    const today = new Date();
    const minDate = new Date(today);
    minDate.setDate(minDate.getDate() + 1); // Tomorrow
    const maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + 7); // Next 7 days
    
    const newDate = prompt(
      `Reschedule Delivery\n\nCurrent delivery date: ${currentOrder.estimatedDelivery}\n\nEnter new date (DD/MM/YYYY):\n(Must be between ${minDate.toLocaleDateString('en-PK')} and ${maxDate.toLocaleDateString('en-PK')})`
    );
    
    if (newDate) {
      // Validate date format
      const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
      const match = newDate.match(dateRegex);
      
      if (match) {
        const [, day, month, year] = match;
        const selectedDate = new Date(year, month - 1, day);
        
        if (selectedDate >= minDate && selectedDate <= maxDate) {
          dispatch(addNotification({
            type: 'success',
            message: `Delivery rescheduled to ${newDate}. You will receive a confirmation SMS shortly.`,
            duration: 5000,
          }));
          
          // Log reschedule request
          console.log('Delivery Rescheduled:', {
            orderId: currentOrder.id,
            oldDate: currentOrder.estimatedDelivery,
            newDate: newDate,
            timestamp: new Date().toISOString()
          });
        } else {
          dispatch(addNotification({
            type: 'error',
            message: 'Invalid date range. Please select a date within the next 7 days.',
            duration: 4000,
          }));
        }
      } else {
        dispatch(addNotification({
          type: 'error',
          message: 'Invalid date format. Please use DD/MM/YYYY format.',
          duration: 4000,
        }));
      }
    }
  };

  const getCurrentStatus = () => {
    if (!currentOrder) return 'No order selected';
    const currentStep = currentOrder.timeline.find(step => step.current);
    return currentStep ? currentStep.title : currentOrder.status.replace('_', ' ').toUpperCase();
  };

  if (orders.length === 0) {
    return (
      <div style={styles.overlay}>
        <div style={styles.modal}>
          <div style={styles.header}>
            <h2 style={styles.title}>Track Your Order</h2>
            <button onClick={onClose} style={styles.closeButton}>×</button>
          </div>
          <div style={styles.content}>
            <div style={styles.noOrders}>
              <div style={styles.noOrdersIcon}>📦</div>
              <h3>No Orders Found</h3>
              <p>You haven't placed any orders yet. Start shopping to track your deliveries!</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2 style={styles.title}>Track Your Order</h2>
          <button onClick={onClose} style={styles.closeButton}>×</button>
        </div>

        <div style={styles.content}>
          {/* Order Selection */}
          {orders.length > 1 && (
            <div style={styles.orderSelection}>
              <h3>Select Order to Track</h3>
              <select 
                value={selectedOrderId} 
                onChange={(e) => handleOrderSelect(e.target.value)}
                style={styles.orderSelect}
              >
                {orders.map((order) => (
                  <option key={order.id} value={order.id}>
                    {order.id} - {new Date(order.orderDate).toLocaleDateString('en-PK', { timeZone: 'Asia/Karachi' })} - Rs.{(order.total * 280).toFixed(0)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {currentOrder && (
            <>
              {/* Order Summary */}
              <div style={styles.orderSummary}>
                <div style={styles.orderInfo}>
                  <h3>Order #{currentOrder.id}</h3>
                  <p>Order Date: <strong>{new Date(currentOrder.orderDate).toLocaleDateString('en-PK', { timeZone: 'Asia/Karachi' })}</strong></p>
                  <p>Estimated Delivery: <strong>{currentOrder.estimatedDelivery}</strong></p>
                  <p>Current Status: <strong style={{color: '#007bff'}}>{getCurrentStatus()}</strong></p>
                  <p>Tracking Number: <strong>{currentOrder.trackingNumber}</strong></p>
                </div>
              </div>

              {/* Order Items */}
              <div style={styles.orderItems}>
                <h4>Order Items ({currentOrder.items.length})</h4>
                <div style={styles.itemsList}>
                  {currentOrder.items.slice(0, 3).map((item, index) => (
                    <div key={index} style={styles.orderItem}>
                      <img src={item.product.image} alt={item.product.title} style={styles.itemImage} />
                      <div style={styles.itemDetails}>
                        <span>{item.product.title.substring(0, 30)}...</span>
                        <span>Qty: {item.quantity}</span>
                      </div>
                    </div>
                  ))}
                  {currentOrder.items.length > 3 && (
                    <div style={styles.moreItems}>
                      +{currentOrder.items.length - 3} more items
                    </div>
                  )}
                </div>
              </div>

              {/* Live Tracking Map Placeholder */}
              <div style={styles.mapContainer}>
                <div style={styles.mapPlaceholder}>
                  <div style={styles.mapIcon}>🗺️</div>
                  <h4>Live Tracking</h4>
                  <p>Current Location: {liveLocation.address}</p>
                  <div style={styles.coordinates}>
                    Lat: {liveLocation.lat.toFixed(4)}, Lng: {liveLocation.lng.toFixed(4)}
                  </div>
                  <div style={styles.liveIndicator}>
                    <span style={styles.pulse}></span>
                    Live Updates
                  </div>
                </div>
              </div>

              {/* Driver Information */}
              <div style={styles.driverInfo}>
                <div style={styles.driverCard}>
                  <div style={styles.driverAvatar}>🚚</div>
                  <div style={styles.driverDetails}>
                    <h4>{currentOrder.deliveryPersonnel.name}</h4>
                    <p>Vehicle: {currentOrder.deliveryPersonnel.vehicle}</p>
                    <p>Phone: {currentOrder.deliveryPersonnel.phone}</p>
                  </div>
                  <div style={styles.driverActions}>
                    <button onClick={handleCallDriver} style={styles.callButton}>
                      📞 Call Driver
                    </button>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div style={styles.timeline}>
                <h3>Delivery Timeline</h3>
                <div style={styles.timelineContainer}>
                  {currentOrder.timeline.map((item, index) => (
                    <div key={index} style={styles.timelineItem}>
                      <div style={styles.timelineIcon}>
                        <span style={{
                          ...styles.statusIcon,
                          color: getStatusColor(item.completed, item.current)
                        }}>
                          {getStatusIcon(item.status, item.completed, item.current)}
                        </span>
                      </div>
                      <div style={styles.timelineContent}>
                        <h4 style={{
                          color: getStatusColor(item.completed, item.current)
                        }}>
                          {item.title}
                        </h4>
                        <p>{item.description}</p>
                        <span style={styles.timestamp}>{item.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Actions */}
          <div style={styles.actions}>
            <button 
              onClick={handleReportIssue} 
              style={styles.reportButton}
              className="hover-lift"
            >
              ⚠️ Report Issue
            </button>
            <button 
              onClick={handleShareTracking}
              style={styles.shareButton}
              className="hover-lift"
            >
              📤 Share Tracking
            </button>
            <button 
              onClick={handleReschedule}
              style={styles.rescheduleButton}
              className="hover-lift"
            >
              📅 Reschedule Delivery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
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
    maxWidth: 700,
    maxHeight: '90vh',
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
    fontSize: 24,
    color: '#333',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: 24,
    cursor: 'pointer',
    color: '#666',
  },
  content: {
    padding: 25,
    maxHeight: 'calc(90vh - 80px)',
    overflowY: 'auto',
  },
  orderSummary: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
  },
  orderInfo: {
    textAlign: 'center',
  },
  mapContainer: {
    marginBottom: 20,
  },
  mapPlaceholder: {
    backgroundColor: '#e9ecef',
    padding: 40,
    borderRadius: 8,
    textAlign: 'center',
    position: 'relative',
  },
  mapIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  coordinates: {
    fontSize: 12,
    color: '#666',
    marginTop: 10,
  },
  liveIndicator: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 15,
    color: '#28a745',
    fontWeight: 600,
  },
  pulse: {
    width: 10,
    height: 10,
    backgroundColor: '#28a745',
    borderRadius: '50%',
    animation: 'pulse 2s infinite',
  },
  driverInfo: {
    marginBottom: 20,
  },
  driverCard: {
    display: 'flex',
    alignItems: 'center',
    gap: 15,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  driverAvatar: {
    fontSize: 40,
  },
  driverDetails: {
    flex: 1,
  },
  driverActions: {
    display: 'flex',
    gap: 10,
  },
  callButton: {
    padding: '8px 16px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
  },
  timeline: {
    marginBottom: 20,
  },
  timelineContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
  timelineItem: {
    display: 'flex',
    gap: 15,
    alignItems: 'flex-start',
  },
  timelineIcon: {
    minWidth: 40,
    textAlign: 'center',
  },
  statusIcon: {
    fontSize: 20,
  },
  timelineContent: {
    flex: 1,
  },
  timestamp: {
    fontSize: 12,
    color: '#666',
  },
  actions: {
    display: 'flex',
    gap: 10,
    flexWrap: 'wrap',
  },
  reportButton: {
    padding: '10px 16px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
  },
  shareButton: {
    padding: '10px 16px',
    backgroundColor: '#17a2b8',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
  },
  rescheduleButton: {
    padding: '10px 16px',
    backgroundColor: '#ffc107',
    color: '#212529',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
  },
  noOrders: {
    textAlign: 'center',
    padding: 60,
    color: '#666',
  },
  noOrdersIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  orderSelection: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  orderSelect: {
    width: '100%',
    padding: 10,
    border: '1px solid #ddd',
    borderRadius: 4,
    fontSize: 14,
    marginTop: 10,
  },
  orderItems: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  itemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    marginTop: 10,
  },
  orderItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 4,
  },
  itemImage: {
    width: 40,
    height: 40,
    objectFit: 'contain',
    borderRadius: 4,
  },
  itemDetails: {
    flex: 1,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: 14,
  },
  moreItems: {
    padding: 10,
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
    fontStyle: 'italic',
  },
};

// Add CSS animation for pulse
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes pulse {
    0% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(1.2); }
    100% { opacity: 1; transform: scale(1); }
  }
`;
document.head.appendChild(styleSheet);

export default DeliveryTracking;