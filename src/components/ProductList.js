import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useGetProductsQuery, useGetProductsByCategoryQuery } from '../services/productsApi';
import {
  selectSearchTerm,
  selectSelectedCategory,
  selectSortBy,
} from '../features/filters/filtersSlice';
import ProductCard from './ProductCard';
import LoadingSkeleton from './LoadingSkeleton';

const ProductList = () => {
  const searchTerm = useSelector(selectSearchTerm);
  const selectedCategory = useSelector(selectSelectedCategory);
  const sortBy = useSelector(selectSortBy);

  // Choose which query to use based on category
  const shouldUseAllProducts = selectedCategory === 'all';
  const allProductsQuery = useGetProductsQuery(undefined, { skip: !shouldUseAllProducts });
  const categoryProductsQuery = useGetProductsByCategoryQuery(selectedCategory, { 
    skip: shouldUseAllProducts 
  });

  const { data: products, error, isLoading } = shouldUseAllProducts 
    ? allProductsQuery 
    : categoryProductsQuery;

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    if (!products) return [];

    let filtered = products;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply sorting
    const sorted = [...filtered];
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      default:
        break;
    }

    return sorted;
  }, [products, searchTerm, sortBy]);

  if (isLoading) return <LoadingSkeleton />;
  if (error) return <div style={styles.error}>Error loading products. Please try again.</div>;
  if (filteredAndSortedProducts.length === 0) {
    return <div style={styles.noResults}>No products found matching your criteria.</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.resultsCount}>
        {filteredAndSortedProducts.length} product{filteredAndSortedProducts.length !== 1 ? 's' : ''} found
      </div>
      <div style={styles.grid} className="product-grid">
        {filteredAndSortedProducts.map((product, index) => (
          <div 
            key={product.id} 
            style={{animationDelay: `${index * 0.1}s`}}
            className="animate-fadeIn"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
  },
  resultsCount: {
    marginBottom: 15,
    color: '#666',
    fontSize: 14,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: 20,
  },
  error: {
    padding: 20,
    backgroundColor: '#f8d7da',
    color: '#721c24',
    borderRadius: 4,
    textAlign: 'center',
  },
  noResults: {
    padding: 40,
    textAlign: 'center',
    color: '#666',
    fontSize: 18,
  },
};

export default ProductList;