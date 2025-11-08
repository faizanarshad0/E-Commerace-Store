import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://fakestoreapi.com/' }),
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => 'products',
      keepUnusedDataFor: 60,
    }),
    getProductById: builder.query({
      query: (id) => `products/${id}`,
    }),
    getCategories: builder.query({
      query: () => 'products/categories',
      keepUnusedDataFor: 300,
    }),
    getProductsByCategory: builder.query({
      query: (category) => `products/category/${category}`,
      keepUnusedDataFor: 60,
    }),
  }),
});

export const { 
  useGetProductsQuery, 
  useGetProductByIdQuery,
  useGetCategoriesQuery,
  useGetProductsByCategoryQuery 
} = productsApi;