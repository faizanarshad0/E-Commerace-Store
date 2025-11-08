import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useGetCategoriesQuery } from '../services/productsApi';
import {
  setSearchTerm,
  setSelectedCategory,
  setSortBy,
  clearFilters,
  selectSearchTerm,
  selectSelectedCategory,
  selectSortBy,
} from '../features/filters/filtersSlice';
import PhotoSearch from './PhotoSearch';
import AnalyticsDashboard from './AnalyticsDashboard';

const SearchAndFilters = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector(selectSearchTerm);
  const selectedCategory = useSelector(selectSelectedCategory);
  const sortBy = useSelector(selectSortBy);
  
  const { data: categories, isLoading: categoriesLoading } = useGetCategoriesQuery();

  return (
    <div style={styles.container}>
      <div style={styles.searchSection}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          style={styles.searchInput}
        />
      </div>
      
      <div style={styles.filtersSection}>
        <select
          value={selectedCategory}
          onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
          style={styles.select}
        >
          <option value="all">All Categories</option>
          {!categoriesLoading && categories?.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
          style={styles.select}
        >
          <option value="default">Sort By</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>

        <button
          onClick={() => dispatch(clearFilters())}
          style={styles.clearButton}
        >
          Clear Filters
        </button>

        <PhotoSearch />
        <AnalyticsDashboard />
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  searchSection: {
    display: 'flex',
  },
  searchInput: {
    flex: 1,
    padding: 10,
    border: '1px solid #ddd',
    borderRadius: 4,
    fontSize: 16,
  },
  filtersSection: {
    display: 'flex',
    gap: 10,
    flexWrap: 'wrap',
  },
  select: {
    padding: 8,
    border: '1px solid #ddd',
    borderRadius: 4,
    backgroundColor: 'white',
  },
  clearButton: {
    padding: '8px 16px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer',
  },
};

export default SearchAndFilters;