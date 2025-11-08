import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchTerm: '',
  selectedCategory: 'all',
  priceRange: [0, 1000],
  sortBy: 'default', // default, price-low, price-high, rating
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
    setSelectedCategory(state, action) {
      state.selectedCategory = action.payload;
    },
    setPriceRange(state, action) {
      state.priceRange = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    clearFilters(state) {
      state.searchTerm = '';
      state.selectedCategory = 'all';
      state.priceRange = [0, 1000];
      state.sortBy = 'default';
    },
  },
});

export const {
  setSearchTerm,
  setSelectedCategory,
  setPriceRange,
  setSortBy,
  clearFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;

// Selectors
export const selectSearchTerm = (state) => state.filters.searchTerm;
export const selectSelectedCategory = (state) => state.filters.selectedCategory;
export const selectPriceRange = (state) => state.filters.priceRange;
export const selectSortBy = (state) => state.filters.sortBy;