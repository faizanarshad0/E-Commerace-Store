import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addNotification } from '../features/notifications/notificationsSlice';

// Fallback motion components
const motion = {
  div: ({ children, style, whileHover, whileTap, animate, transition, initial, exit, ...props }) => (
    <div style={style} className="motion-div animate-scaleIn" {...props}>
      {children}
    </div>
  ),
  span: ({ children, style, initial, animate, exit, transition, ...props }) => (
    <span style={style} className="motion-span" {...props}>
      {children}
    </span>
  ),
  button: ({ children, style, whileHover, whileTap, onClick, disabled, ...props }) => (
    <button 
      style={style} 
      onClick={onClick} 
      disabled={disabled}
      className="motion-button hover-scale"
      {...props}
    >
      {children}
    </button>
  ),
};

const AnimatePresence = ({ children, mode }) => <>{children}</>;

const FloatingChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm here to help you with your shopping. How can I assist you today?",
      sender: 'support',
      timestamp: new Date(),
      avatar: '👩‍💼'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const messagesEndRef = useRef(null);
  const dispatch = useDispatch();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!isOpen && messages.length > 1) {
      setUnreadCount(messages.filter(m => m.sender === 'support').length - 1);
    } else {
      setUnreadCount(0);
    }
  }, [isOpen, messages]);

  const quickReplies = [
    "Track my order",
    "Return policy",
    "Payment options",
    "Shipping info",
    "Product availability"
  ];

  const generateSupportResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('track') || message.includes('order')) {
      return "I can help you track your order! Please provide your order number, or you can use the 'Track Order' button in the header.";
    }
    
    if (message.includes('return') || message.includes('refund')) {
      return "Our return policy allows returns within 30 days of purchase. Items must be in original condition. Would you like me to start a return request?";
    }
    
    if (message.includes('payment') || message.includes('pay')) {
      return "We accept all major credit cards, PayPal, and cash on delivery. All payments are secured with SSL encryption.";
    }
    
    if (message.includes('shipping') || message.includes('delivery')) {
      return "We offer free shipping on orders over $50. Standard delivery takes 3-5 business days, express delivery 1-2 days.";
    }
    
    if (message.includes('available') || message.includes('stock')) {
      return "I can check product availability for you. Please share the product name or link, and I'll verify the stock status.";
    }
    
    if (message.includes('discount') || message.includes('coupon')) {
      return "Great news! Use code SAVE10 for 10% off your first order. Check our deals section for more offers!";
    }
    
    if (message.includes('size') || message.includes('fit')) {
      return "Each product page has a detailed size guide. You can also use our virtual try-on feature for clothing items.";
    }
    
    return "Thank you for your message! I'm here to help with orders, returns, payments, shipping, and product questions. How can I assist you?";
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate support response
    setTimeout(() => {
      const supportResponse = {
        id: Date.now() + 1,
        text: generateSupportResponse(inputText),
        sender: 'support',
        timestamp: new Date(),
        avatar: '👩‍💼'
      };

      setMessages(prev => [...prev, supportResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleQuickReply = (reply) => {
    setInputText(reply);
    handleSendMessage();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <motion.div
        style={styles.chatButton}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        animate={{ 
          y: [0, -5, 0],
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              style={styles.chatIcon}
            >
              ✕
            </motion.span>
          ) : (
            <motion.span
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              style={styles.chatIcon}
            >
              💬
            </motion.span>
          )}
        </AnimatePresence>
        
        {unreadCount > 0 && !isOpen && (
          <motion.div
            style={styles.unreadBadge}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            key={unreadCount}
          >
            {unreadCount}
          </motion.div>
        )}
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            style={styles.chatWindow}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div style={styles.chatHeader}>
              <div style={styles.headerInfo}>
                <div style={styles.avatar}>👩‍💼</div>
                <div>
                  <div style={styles.agentName}>Sarah - Customer Support</div>
                  <div style={styles.agentStatus}>
                    <span style={styles.onlineIndicator}></span>
                    Online
                  </div>
                </div>
              </div>
              <motion.button
                style={styles.minimizeButton}
                onClick={() => setIsOpen(false)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                −
              </motion.button>
            </div>

            {/* Messages */}
            <div style={styles.messagesContainer}>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  style={{
                    ...styles.message,
                    ...(message.sender === 'user' ? styles.userMessage : styles.supportMessage),
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {message.sender === 'support' && (
                    <div style={styles.messageAvatar}>{message.avatar}</div>
                  )}
                  <div style={styles.messageContent}>
                    <div style={styles.messageText}>{message.text}</div>
                    <div style={styles.messageTime}>
                      {message.timestamp.toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  style={{...styles.message, ...styles.supportMessage}}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div style={styles.messageAvatar}>👩‍💼</div>
                  <div style={styles.typingIndicator}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length === 1 && (
              <motion.div
                style={styles.quickReplies}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div style={styles.quickRepliesTitle}>Quick questions:</div>
                <div style={styles.quickRepliesGrid}>
                  {quickReplies.map((reply, index) => (
                    <motion.button
                      key={reply}
                      style={styles.quickReplyButton}
                      onClick={() => handleQuickReply(reply)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                    >
                      {reply}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Input */}
            <div style={styles.inputContainer}>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                style={styles.input}
              />
              <motion.button
                onClick={handleSendMessage}
                style={styles.sendButton}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={!inputText.trim()}
              >
                ➤
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const styles = {
  chatButton: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #007bff, #0056b3)',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 25px rgba(0, 123, 255, 0.3)',
    zIndex: 1000,
    fontSize: '24px',
  },
  chatIcon: {
    display: 'block',
  },
  unreadBadge: {
    position: 'absolute',
    top: '-5px',
    right: '-5px',
    background: '#dc3545',
    color: 'white',
    borderRadius: '50%',
    width: '24px',
    height: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: '700',
  },
  chatWindow: {
    position: 'fixed',
    bottom: '100px',
    right: '30px',
    width: '380px',
    height: '500px',
    background: 'white',
    borderRadius: '16px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 1000,
    overflow: 'hidden',
  },
  chatHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px',
    background: 'linear-gradient(135deg, #007bff, #0056b3)',
    color: 'white',
  },
  headerInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  avatar: {
    fontSize: '32px',
  },
  agentName: {
    fontWeight: '600',
    fontSize: '16px',
  },
  agentStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    opacity: 0.9,
  },
  onlineIndicator: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#28a745',
  },
  minimizeButton: {
    background: 'rgba(255, 255, 255, 0.2)',
    border: 'none',
    color: 'white',
    borderRadius: '50%',
    width: '32px',
    height: '32px',
    cursor: 'pointer',
    fontSize: '18px',
  },
  messagesContainer: {
    flex: 1,
    padding: '20px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  message: {
    display: 'flex',
    gap: '8px',
    maxWidth: '80%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    flexDirection: 'row-reverse',
  },
  supportMessage: {
    alignSelf: 'flex-start',
  },
  messageAvatar: {
    fontSize: '24px',
    flexShrink: 0,
  },
  messageContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  messageText: {
    padding: '12px 16px',
    borderRadius: '18px',
    fontSize: '14px',
    lineHeight: '1.4',
    background: '#f1f3f5',
    color: '#333',
  },
  messageTime: {
    fontSize: '11px',
    color: '#6c757d',
    textAlign: 'right',
  },
  typingIndicator: {
    display: 'flex',
    gap: '4px',
    padding: '12px 16px',
    background: '#f1f3f5',
    borderRadius: '18px',
  },
  quickReplies: {
    padding: '0 20px 20px',
  },
  quickRepliesTitle: {
    fontSize: '12px',
    color: '#6c757d',
    marginBottom: '12px',
    fontWeight: '500',
  },
  quickRepliesGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  quickReplyButton: {
    padding: '10px 12px',
    background: '#f8f9fa',
    border: '1px solid #e9ecef',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '13px',
    textAlign: 'left',
    transition: 'all 0.2s ease',
  },
  inputContainer: {
    display: 'flex',
    padding: '20px',
    borderTop: '1px solid #e9ecef',
    gap: '12px',
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    border: '1px solid #e9ecef',
    borderRadius: '25px',
    outline: 'none',
    fontSize: '14px',
  },
  sendButton: {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #007bff, #0056b3)',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};

// Add CSS for typing animation
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  .typing-indicator span {
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #999;
    animation: typing 1.4s infinite;
  }
  
  .typing-indicator span:nth-child(2) {
    animation-delay: 0.2s;
  }
  
  .typing-indicator span:nth-child(3) {
    animation-delay: 0.4s;
  }
  
  @keyframes typing {
    0%, 60%, 100% { transform: translateY(0); }
    30% { transform: translateY(-8px); }
  }
`;
document.head.appendChild(styleSheet);

export default FloatingChatWidget;