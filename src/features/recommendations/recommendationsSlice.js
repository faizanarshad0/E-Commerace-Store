import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  viewedProducts: JSON.parse(localStorage.getItem('viewedProducts') || '[]'),
  recommendations: [],
  personalizedFeed: [],
  userPreferences: {
    categories: {},
    priceRange: [0, 1000],
    brands: {},
  },
};

const recommendationsSlice = createSlice({
  name: 'recommendations',
  initialState,
  reducers: {
    addViewedProduct(state, action) {
      const product = action.payload;
      const existingIndex = state.viewedProducts.findIndex(p => p.id === product.id);
      
      if (existingIndex >= 0) {
        state.viewedProducts.splice(existingIndex, 1);
      }
      
      state.viewedProducts.unshift(product);
      
      // Keep only last 50 viewed products
      if (state.viewedProducts.length > 50) {
        state.viewedProducts = state.viewedProducts.slice(0, 50);
      }
      
      // Update user preferences based on viewed product
      const category = product.category;
      state.userPreferences.categories[category] = 
        (state.userPreferences.categories[category] || 0) + 1;
      
      // Save to localStorage
      localStorage.setItem('viewedProducts', JSON.stringify(state.viewedProducts));
    },
    
    generateRecommendations(state, action) {
      const allProducts = action.payload;
      const viewedCategories = Object.keys(state.userPreferences.categories);
      
      if (viewedCategories.length === 0) {
        // If no viewing history, recommend popular items
        state.recommendations = allProducts
          .filter(p => p.rating?.rate >= 4)
          .slice(0, 8);
        return;
      }
      
      // Get most viewed category
      const topCategory = Object.entries(state.userPreferences.categories)
        .sort(([,a], [,b]) => b - a)[0][0];
      
      // Recommend products from similar categories
      const recommended = allProducts
        .filter(p => p.category === topCategory || viewedCategories.includes(p.category))
        .filter(p => !state.viewedProducts.some(viewed => viewed.id === p.id))
        .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
        .slice(0, 8);
      
      state.recommendations = recommended;
    },
    
    updatePersonalizedFeed(state, action) {
      const allProducts = action.payload;
      const viewedCategories = Object.keys(state.userPreferences.categories);
      
      // Create personalized sections
      const feed = [];
      
      if (viewedCategories.length > 0) {
        const topCategory = Object.entries(state.userPreferences.categories)
          .sort(([,a], [,b]) => b - a)[0][0];
        
        feed.push({
          title: `More in ${topCategory.charAt(0).toUpperCase() + topCategory.slice(1)}`,
          products: allProducts
            .filter(p => p.category === topCategory)
            .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
        });
      }
      
      // Add trending products (high rated)
      feed.push({
        title: 'Trending Now ⭐',
        products: allProducts
          .filter(p => p.rating?.rate >= 4.0)
          .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
      });
      
      // Add budget-friendly options
      feed.push({
        title: 'Budget Friendly 💰',
        products: allProducts
          .filter(p => p.price <= 50)
          .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
      });

      // Add premium products
      feed.push({
        title: 'Premium Collection 👑',
        products: allProducts
          .filter(p => p.price > 100)
          .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
      });

      // Add new arrivals (simulate by shuffling)
      const shuffled = [...allProducts].sort(() => 0.5 - Math.random());
      feed.push({
        title: 'New Arrivals 🆕',
        products: shuffled.slice(0, 12)
      });
      
      state.personalizedFeed = feed.filter(section => section.products.length > 0);
    },
    
    clearRecommendations(state) {
      state.viewedProducts = [];
      state.recommendations = [];
      state.personalizedFeed = [];
      state.userPreferences = {
        categories: {},
        priceRange: [0, 1000],
        brands: {},
      };
      localStorage.removeItem('viewedProducts');
    },
  },
});

export const {
  addViewedProduct,
  generateRecommendations,
  updatePersonalizedFeed,
  clearRecommendations,
} = recommendationsSlice.actions;

export default recommendationsSlice.reducer;

export const selectViewedProducts = (state) => state.recommendations.viewedProducts;
export const selectRecommendations = (state) => state.recommendations.recommendations;
export const selectPersonalizedFeed = (state) => state.recommendations.personalizedFeed;
export const selectUserPreferences = (state) => state.recommendations.userPreferences;