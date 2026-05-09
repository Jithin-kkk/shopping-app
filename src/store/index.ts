import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/authSlice';
import cartReducer from './features/cartSlice';
import wishlistReducer from './features/wishlistSlice';

// Load state from local storage
const loadState = () => {
  try {
    const serializedCart = localStorage.getItem('luxmall_cart');
    const serializedWishlist = localStorage.getItem('luxmall_wishlist');
    
    return {
      cart: serializedCart ? { ...JSON.parse(serializedCart), isDrawerOpen: false } : undefined,
      wishlist: serializedWishlist ? JSON.parse(serializedWishlist) : undefined,
    };
  } catch (err) {
    console.error('Could not load state', err);
    return undefined;
  }
};

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
  preloadedState,
});

// Save state to local storage whenever it changes
store.subscribe(() => {
  try {
    const state = store.getState();
    const cartToSave = { items: state.cart.items, status: state.cart.status };
    const wishlistToSave = { items: state.wishlist.items };
    
    localStorage.setItem('luxmall_cart', JSON.stringify(cartToSave));
    localStorage.setItem('luxmall_wishlist', JSON.stringify(wishlistToSave));
  } catch (err) {
    console.error('Could not save state', err);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

