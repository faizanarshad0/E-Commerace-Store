import { configureStore } from '@reduxjs/toolkit';
import { productsApi } from '../services/productsApi';
import cartReducer from '../features/cart/cartSlice';
import filtersReducer from '../features/filters/filtersSlice';
import notificationsReducer from '../features/notifications/notificationsSlice';
import recommendationsReducer from '../features/recommendations/recommendationsSlice';
import loyaltyReducer from '../features/loyalty/loyaltySlice';
import ordersReducer from '../features/orders/ordersSlice';
import wishlistReducer from '../features/wishlist/wishlistSlice';

export const store = configureStore({
  reducer: {
    [productsApi.reducerPath]: productsApi.reducer,
    cart: cartReducer,
    filters: filtersReducer,
    notifications: notificationsReducer,
    recommendations: recommendationsReducer,
    loyalty: loyaltyReducer,
    orders: ordersReducer,
    wishlist: wishlistReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});