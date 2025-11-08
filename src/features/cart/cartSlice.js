import { createSlice } from '@reduxjs/toolkit';

// Load cart from localStorage
const loadCartFromStorage = () => {
  try {
    const serializedCart = localStorage.getItem('cart');
    if (serializedCart === null) return {};
    return JSON.parse(serializedCart);
  } catch (err) {
    return {};
  }
};

// Save cart to localStorage
const saveCartToStorage = (items) => {
  try {
    const serializedCart = JSON.stringify(items);
    localStorage.setItem('cart', serializedCart);
  } catch (err) {
    // Ignore write errors
  }
};

const initialState = {
  items: loadCartFromStorage()
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const product = action.payload;
      const id = product.id;
      if (state.items[id]) {
        state.items[id].quantity += 1;
      } else {
        state.items[id] = { product, quantity: 1 };
      }
      saveCartToStorage(state.items);
    },
    removeItem(state, action) {
      const id = action.payload;
      delete state.items[id];
      saveCartToStorage(state.items);
    },
    incrementQuantity(state, action) {
      const id = action.payload;
      if (state.items[id]) state.items[id].quantity += 1;
      saveCartToStorage(state.items);
    },
    decrementQuantity(state, action) {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].quantity -= 1;
        if (state.items[id].quantity <= 0) delete state.items[id];
      }
      saveCartToStorage(state.items);
    },
    clearCart(state) {
      state.items = {};
      saveCartToStorage(state.items);
    },
  },
});

export const {
  addItem,
  removeItem,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

export const selectCartItemsArray = (state) =>
  Object.values(state.cart.items);

export const selectCartTotal = (state) =>
  Object.values(state.cart.items).reduce(
    (sum, it) => sum + it.product.price * it.quantity,
    0
  );

export const selectCartCount = (state) =>
  Object.values(state.cart.items).reduce((sum, it) => sum + it.quantity, 0);