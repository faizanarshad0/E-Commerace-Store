import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addNotification } from '../features/notifications/notificationsSlice';

const SimpleChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm here to help you with your shopping. How can I assist you today?",
      sender: 'support',
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const dispatch = useDispatch();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = [
    "Track my order",
    "Return policy", 
    "Payment options",
    "Shipping info"
  ];

  const generateResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('track') || message.includes('order')) {
      return "I can help you track your order! Please use the 'Track Order' button in the header or provide your order number.";
    }
    
    if (message.includes('return') || message.includes('refund')) {
      return "Our return policy allows returns within 30 days. Items must be in original condition. Would you like me to help you start a return?";
    }
    
    if (message.includes('payment')) {
      return "We accept all major credit cards, PayPal, and cash on delivery. All payments are secured with SSL encryption.";
    }
    
    if (message.includes('shipping') || message.includes('delivery')) {
      return "We offer free shipping on orders over $50. Standard delivery takes 3-4 days in Pakistan.";
    }
    
    return "Thank you for your message! I'm here to help with orders, returns, payments, and shipping. How can I assist you?";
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

    setTimeout(() => {
      const supportResponse = {
        id: Date.now() + 1,
        text: generateResponse(inputText),
        sender: 'support',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, supportResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickReply = (reply) => {
    setInputText(reply);
    setTimeout(() => handleSendMessage(), 100);
  };

  return (
    <>
      {/* Chat Button */}
      <div
        style={styles.chatButton}
        onClick={() => setIsOpen(!isOpen)}
        className="fab"
      >
        {isOpen ? '✕' : '💬'}
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div style={styles.chatWindow} className="animate-slideInUp">
          {/* Header */}
          <div style={styles.chatHeader}>
            <div style={styles.headerInfo}>
              <div style={styles.avatar}>👩‍💼</div>
              <div>
                <div style={styles.agentName}>Customer Support</div>
                <div style={styles.agentStatus}>
                  <span style={styles.onlineIndicator}></span>
                  Online
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div style={styles.messagesContainer}>
            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  ...styles.message,
                  ...(message.sender === 'user' ? styles.userMessage : styles.supportMessage),
                }}
                className="animate-fadeIn"
              >
                <div style={styles.messageText}>{message.text}</div>
                <div style={styles.messageTime}>
                  {message.timestamp.toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </div>
              </div>
            ))}

            {isTyping && (
              <div style={{...styles.message, ...styles.supportMessage}}>
                <div style={styles.typingIndicator}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {messages.length === 1 && (
            <div style={styles.quickReplies}>
              <div style={styles.quickRepliesTitle}>Quick questions:</div>
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  style={styles.quickReplyButton}
                  onClick={() => handleQuickReply(reply)}
                  className="hover-scale"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={styles.inputContainer}>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message..."
              style={styles.input}
            />
            <button
              onClick={handleSendMessage}
              style={styles.sendButton}
              disabled={!inputText.trim()}
            >
              ➤
            </button>
          </div>
        </div>
      )}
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
    transition: 'all 0.3s ease',
  },
  chatWindow: {
    position: 'fixed',
    bottom: '100px',
    right: '30px',
    width: '350px',
    height: '450px',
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
  messagesContainer: {
    flex: 1,
    padding: '20px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  message: {
    maxWidth: '80%',
    padding: '10px 14px',
    borderRadius: '18px',
    fontSize: '14px',
    lineHeight: '1.4',
  },
  userMessage: {
    alignSelf: 'flex-end',
    background: '#007bff',
    color: 'white',
  },
  supportMessage: {
    alignSelf: 'flex-start',
    background: '#f1f3f5',
    color: '#333',
  },
  messageText: {
    marginBottom: '4px',
  },
  messageTime: {
    fontSize: '11px',
    opacity: 0.7,
  },
  typingIndicator: {
    display: 'flex',
    gap: '4px',
    padding: '12px 16px',
  },
  quickReplies: {
    padding: '0 20px 15px',
  },
  quickRepliesTitle: {
    fontSize: '12px',
    color: '#6c757d',
    marginBottom: '10px',
    fontWeight: '500',
  },
  quickReplyButton: {
    display: 'block',
    width: '100%',
    padding: '8px 12px',
    margin: '4px 0',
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
    padding: '15px',
    borderTop: '1px solid #e9ecef',
    gap: '10px',
  },
  input: {
    flex: 1,
    padding: '10px 14px',
    border: '1px solid #e9ecef',
    borderRadius: '20px',
    outline: 'none',
    fontSize: '14px',
  },
  sendButton: {
    width: '40px',
    height: '40px',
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

export default SimpleChatWidget;