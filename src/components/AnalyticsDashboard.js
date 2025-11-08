import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useGetProductsQuery } from '../services/productsApi';
import { selectViewedProducts } from '../features/recommendations/recommendationsSlice';
import { selectCartItemsArray } from '../features/cart/cartSlice';

const AnalyticsDashboard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: products } = useGetProductsQuery();
  const viewedProducts = useSelector(selectViewedProducts);
  const cartItems = useSelector(selectCartItemsArray);

  // Calculate analytics using useMemo to prevent infinite loops
  const analytics = React.useMemo(() => {
    if (!products || !viewedProducts) {
      return {
        totalProducts: 0,
        totalViews: 0,
        cartValue: 0,
        topCategories: [],
        revenueByCategory: [],
        popularProducts: [],
        conversionRate: 0,
      };
    }

    // Category analytics
    const categoryViews = {};
    const categoryRevenue = {};
    
    viewedProducts.forEach(product => {
      const category = product.category;
      categoryViews[category] = (categoryViews[category] || 0) + 1;
    });

    cartItems.forEach(item => {
      const category = item.product.category;
      const revenue = item.product.price * item.quantity;
      categoryRevenue[category] = (categoryRevenue[category] || 0) + revenue;
    });

    const topCategories = Object.entries(categoryViews)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([category, views]) => ({ category, views }));

    const revenueByCategory = Object.entries(categoryRevenue)
      .sort(([,a], [,b]) => b - a)
      .map(([category, revenue]) => ({ category, revenue }));

    // Popular products (most viewed)
    const productViews = {};
    viewedProducts.forEach(product => {
      productViews[product.id] = (productViews[product.id] || 0) + 1;
    });

    const popularProducts = Object.entries(productViews)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([productId, views]) => {
        const product = viewedProducts.find(p => p.id.toString() === productId);
        return { product, views };
      })
      .filter(item => item.product);

    const cartValue = cartItems.reduce((sum, item) => 
      sum + (item.product.price * item.quantity), 0
    );

    const conversionRate = viewedProducts.length > 0 
      ? (cartItems.length / viewedProducts.length * 100) 
      : 0;

    return {
      totalProducts: products?.length || 0,
      totalViews: viewedProducts.length,
      cartValue,
      topCategories,
      revenueByCategory,
      popularProducts,
      conversionRate,
    };
  }, [products, viewedProducts, cartItems]);

  const formatCurrency = (amount) => `$${amount.toFixed(2)}`;
  const formatPercentage = (value) => `${value.toFixed(1)}%`;

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        style={styles.triggerButton}
        title="View Analytics"
      >
        📊 Analytics
      </button>
    );
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2 style={styles.title}>Analytics Dashboard</h2>
          <button onClick={() => setIsOpen(false)} style={styles.closeButton}>
            ×
          </button>
        </div>

        <div style={styles.content}>
          {/* Key Metrics */}
          <div style={styles.metricsGrid}>
            <div style={styles.metricCard}>
              <div style={styles.metricValue}>{analytics.totalProducts}</div>
              <div style={styles.metricLabel}>Total Products</div>
            </div>
            
            <div style={styles.metricCard}>
              <div style={styles.metricValue}>{analytics.totalViews}</div>
              <div style={styles.metricLabel}>Product Views</div>
            </div>
            
            <div style={styles.metricCard}>
              <div style={styles.metricValue}>{formatCurrency(analytics.cartValue)}</div>
              <div style={styles.metricLabel}>Cart Value</div>
            </div>
            
            <div style={styles.metricCard}>
              <div style={styles.metricValue}>{formatPercentage(analytics.conversionRate)}</div>
              <div style={styles.metricLabel}>Conversion Rate</div>
            </div>
          </div>

          {/* Charts Section */}
          <div style={styles.chartsGrid}>
            {/* Top Categories */}
            <div style={styles.chartCard}>
              <h3 style={styles.chartTitle}>Top Categories by Views</h3>
              <div style={styles.barChart}>
                {analytics.topCategories.map((item, index) => (
                  <div key={index} style={styles.barItem}>
                    <div style={styles.barLabel}>
                      {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                    </div>
                    <div style={styles.barContainer}>
                      <div 
                        style={{
                          ...styles.bar,
                          width: `${(item.views / Math.max(...analytics.topCategories.map(c => c.views))) * 100}%`,
                          backgroundColor: `hsl(${index * 60}, 70%, 50%)`,
                        }}
                      />
                      <span style={styles.barValue}>{item.views}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue by Category */}
            <div style={styles.chartCard}>
              <h3 style={styles.chartTitle}>Revenue by Category</h3>
              <div style={styles.barChart}>
                {analytics.revenueByCategory.map((item, index) => (
                  <div key={index} style={styles.barItem}>
                    <div style={styles.barLabel}>
                      {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                    </div>
                    <div style={styles.barContainer}>
                      <div 
                        style={{
                          ...styles.bar,
                          width: `${(item.revenue / Math.max(...analytics.revenueByCategory.map(c => c.revenue))) * 100}%`,
                          backgroundColor: `hsl(${index * 80 + 120}, 70%, 50%)`,
                        }}
                      />
                      <span style={styles.barValue}>{formatCurrency(item.revenue)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Popular Products */}
          <div style={styles.popularProducts}>
            <h3 style={styles.sectionTitle}>Most Viewed Products</h3>
            <div style={styles.productsList}>
              {analytics.popularProducts.map((item, index) => (
                <div key={index} style={styles.productItem}>
                  <div style={styles.productRank}>#{index + 1}</div>
                  <img 
                    src={item.product.image} 
                    alt={item.product.title}
                    style={styles.productImage}
                  />
                  <div style={styles.productInfo}>
                    <div style={styles.productTitle}>
                      {item.product.title.substring(0, 40)}...
                    </div>
                    <div style={styles.productMeta}>
                      {item.views} views • {formatCurrency(item.product.price)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Insights */}
          <div style={styles.insights}>
            <h3 style={styles.sectionTitle}>Key Insights</h3>
            <div style={styles.insightsList}>
              <div style={styles.insight}>
                <span style={styles.insightIcon}>🎯</span>
                <div>
                  <strong>Top Category:</strong> {analytics.topCategories[0]?.category || 'N/A'} 
                  ({analytics.topCategories[0]?.views || 0} views)
                </div>
              </div>
              
              <div style={styles.insight}>
                <span style={styles.insightIcon}>💰</span>
                <div>
                  <strong>Highest Revenue Category:</strong> {analytics.revenueByCategory[0]?.category || 'N/A'} 
                  ({formatCurrency(analytics.revenueByCategory[0]?.revenue || 0)})
                </div>
              </div>
              
              <div style={styles.insight}>
                <span style={styles.insightIcon}>📈</span>
                <div>
                  <strong>Conversion Rate:</strong> {formatPercentage(analytics.conversionRate)} 
                  {analytics.conversionRate > 10 ? ' (Excellent!)' : analytics.conversionRate > 5 ? ' (Good)' : ' (Needs improvement)'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  triggerButton: {
    padding: '10px 16px',
    backgroundColor: '#6f42c1',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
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
    width: '95%',
    maxWidth: 1000,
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
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 20,
    marginBottom: 30,
  },
  metricCard: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 8,
    textAlign: 'center',
    border: '1px solid #e9ecef',
  },
  metricValue: {
    fontSize: 32,
    fontWeight: 700,
    color: '#007bff',
    marginBottom: 5,
  },
  metricLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: 500,
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: 20,
    marginBottom: 30,
  },
  chartCard: {
    backgroundColor: 'white',
    border: '1px solid #e9ecef',
    borderRadius: 8,
    padding: 20,
  },
  chartTitle: {
    margin: '0 0 20px 0',
    fontSize: 18,
    color: '#333',
  },
  barChart: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  barItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  barLabel: {
    minWidth: 120,
    fontSize: 14,
    color: '#333',
  },
  barContainer: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  bar: {
    height: 20,
    borderRadius: 10,
    minWidth: 20,
  },
  barValue: {
    fontSize: 12,
    color: '#666',
    minWidth: 40,
  },
  popularProducts: {
    marginBottom: 30,
  },
  sectionTitle: {
    margin: '0 0 20px 0',
    fontSize: 20,
    color: '#333',
  },
  productsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
  productItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 15,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  productRank: {
    fontSize: 18,
    fontWeight: 700,
    color: '#007bff',
    minWidth: 30,
  },
  productImage: {
    width: 50,
    height: 50,
    objectFit: 'contain',
    borderRadius: 4,
  },
  productInfo: {
    flex: 1,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: 500,
    color: '#333',
    marginBottom: 5,
  },
  productMeta: {
    fontSize: 12,
    color: '#666',
  },
  insights: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 8,
  },
  insightsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
  insight: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  insightIcon: {
    fontSize: 20,
  },
};

export default AnalyticsDashboard;