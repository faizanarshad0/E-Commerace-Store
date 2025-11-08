import React, { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useGetProductsQuery } from '../services/productsApi';

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your shopping assistant. I can help you find products, answer questions, or give recommendations. Try asking me something like 'show me budget laptops' or 'what are the trending products?'",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  
  const { data: products } = useGetProductsQuery();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (!products) {
      return "I'm still loading the product catalog. Please try again in a moment.";
    }

    // Budget/cheap products
    if (message.includes('budget') || message.includes('cheap') || message.includes('affordable')) {
      const budgetProducts = products.filter(p => p.price <= 50).slice(0, 3);
      if (budgetProducts.length > 0) {
        return `Here are some budget-friendly options:\n\n${budgetProducts.map(p => 
          `• ${p.title.substring(0, 50)}... - $${p.price.toFixed(2)}`
        ).join('\n')}`;
      }
    }

    // Electronics/laptops
    if (message.includes('laptop') || message.includes('computer') || message.includes('electronics')) {
      const electronics = products.filter(p => 
        p.category === 'electronics' || 
        p.title.toLowerCase().includes('laptop') ||
        p.title.toLowerCase().includes('computer')
      ).slice(0, 3);
      
      if (electronics.length > 0) {
        return `Here are some electronics I found:\n\n${electronics.map(p => 
          `• ${p.title.substring(0, 50)}... - $${p.price.toFixed(2)}\n  Rating: ${p.rating?.rate || 'N/A'}/5`
        ).join('\n\n')}`;
      }
    }

    // Clothing
    if (message.includes('clothes') || message.includes('shirt') || message.includes('fashion')) {
      const clothing = products.filter(p => 
        p.category === "men's clothing" || p.category === "women's clothing"
      ).slice(0, 3);
      
      if (clothing.length > 0) {
        return `Here are some clothing items:\n\n${clothing.map(p => 
          `• ${p.title.substring(0, 50)}... - $${p.price.toFixed(2)}`
        ).join('\n')}`;
      }
    }

    // Trending/popular
    if (message.includes('trending') || message.includes('popular') || message.includes('best')) {
      const trending = products
        .filter(p => p.rating?.rate >= 4)
        .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
        .slice(0, 3);
      
      if (trending.length > 0) {
        return `Here are our trending products:\n\n${trending.map(p => 
          `• ${p.title.substring(0, 50)}... - $${p.price.toFixed(2)}\n  ⭐ ${p.rating?.rate}/5 (${p.rating?.count} reviews)`
        ).join('\n\n')}`;
      }
    }

    // Price range queries
    if (message.includes('under') || message.includes('below')) {
      const priceMatch = message.match(/\$?(\d+)/);
      if (priceMatch) {
        const maxPrice = parseInt(priceMatch[1]);
        const affordableProducts = products.filter(p => p.price <= maxPrice).slice(0, 3);
        
        if (affordableProducts.length > 0) {
          return `Products under $${maxPrice}:\n\n${affordableProducts.map(p => 
            `• ${p.title.substring(0, 50)}... - $${p.price.toFixed(2)}`
          ).join('\n')}`;
        }
      }
    }

    // Categories
    if (message.includes('jewelry')) {
      const jewelry = products.filter(p => p.category === 'jewelery').slice(0, 3);
      if (jewelry.length > 0) {
        return `Here's some beautiful jewelry:\n\n${jewelry.map(p => 
          `• ${p.title.substring(0, 50)}... - $${p.price.toFixed(2)}`
        ).join('\n')}`;
      }
    }

    // Help/commands
    if (message.includes('help') || message.includes('what can you do')) {
      return `I can help you with:\n\n• Finding budget products: "show me cheap items"\n• Category searches: "show me electronics"\n• Price range: "products under $50"\n• Trending items: "what's popular?"\n• Specific items: "laptops", "shirts", "jewelry"\n\nJust ask me naturally!`;
    }

    // Default responses
    const defaultResponses = [
      "I'm not sure about that specific request. Try asking me about product categories, prices, or say 'help' to see what I can do!",
      "Let me help you find what you're looking for! Try asking about 'budget products', 'electronics', or 'trending items'.",
      "I can help you discover great products! Ask me about specific categories or price ranges.",
    ];

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendMessage = async () => {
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

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: generateBotResponse(inputText),
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        style={styles.chatButton}
        title="Chat with AI Assistant"
      >
        🤖
      </button>
    );
  }

  return (
    <div style={styles.chatContainer}>
      <div style={styles.chatHeader}>
        <div style={styles.headerInfo}>
          <span style={styles.botIcon}>🤖</span>
          <div>
            <div style={styles.botName}>AI Shopping Assistant</div>
            <div style={styles.botStatus}>Online</div>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          style={styles.closeButton}
        >
          ×
        </button>
      </div>

      <div style={styles.messagesContainer}>
        {messages.map((message) => (
          <div
            key={message.id}
            style={{
              ...styles.message,
              ...(message.sender === 'user' ? styles.userMessage : styles.botMessage),
            }}
          >
            <div style={styles.messageText}>
              {message.text.split('\n').map((line, index) => (
                <div key={index}>{line}</div>
              ))}
            </div>
            <div style={styles.messageTime}>
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div style={{...styles.message, ...styles.botMessage}}>
            <div style={styles.typingIndicator}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div style={styles.inputContainer}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me about products..."
          style={styles.input}
        />
        <button
          onClick={handleSendMessage}
          style={styles.sendButton}
          disabled={!inputText.trim()}
        >
          Send
        </button>
      </div>
    </div>
  );
};

const styles = {
  chatButton: {
    position: 'fixed',
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: '50%',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    fontSize: 24,
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0, 123, 255, 0.3)',
    zIndex: 1000,
  },
  chatContainer: {
    position: 'fixed',
    bottom: 20,
    right: 20,
    width: 350,
    height: 500,
    backgroundColor: 'white',
    borderRadius: 12,
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 1000,
  },
  chatHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#007bff',
    color: 'white',
    borderRadius: '12px 12px 0 0',
  },
  headerInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  botIcon: {
    fontSize: 24,
  },
  botName: {
    fontWeight: 600,
    fontSize: 14,
  },
  botStatus: {
    fontSize: 12,
    opacity: 0.8,
  },
  closeButton: {
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: 20,
    cursor: 'pointer',
  },
  messagesContainer: {
    flex: 1,
    padding: 15,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  message: {
    maxWidth: '80%',
    padding: 10,
    borderRadius: 12,
    fontSize: 14,
    lineHeight: 1.4,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#007bff',
    color: 'white',
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#f1f3f5',
    color: '#333',
  },
  messageText: {
    marginBottom: 5,
  },
  messageTime: {
    fontSize: 11,
    opacity: 0.7,
  },
  typingIndicator: {
    display: 'flex',
    gap: 3,
  },
  inputContainer: {
    display: 'flex',
    padding: 15,
    borderTop: '1px solid #eee',
    gap: 10,
  },
  input: {
    flex: 1,
    padding: 10,
    border: '1px solid #ddd',
    borderRadius: 20,
    outline: 'none',
  },
  sendButton: {
    padding: '10px 15px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: 20,
    cursor: 'pointer',
    fontSize: 12,
  },
};

// Add CSS for typing animation
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes typing {
    0%, 60%, 100% { transform: translateY(0); }
    30% { transform: translateY(-10px); }
  }
  
  .typing-indicator span {
    display: inline-block;
    width: 8px;
    height: 8px;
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
`;
document.head.appendChild(styleSheet);

export default AIChatbot;