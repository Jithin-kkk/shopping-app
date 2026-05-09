import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { CartItem } from '../../types';

const initialState = {
  items: [] as CartItem[],
  status: 'idle',
  isDrawerOpen: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<CartItem>) {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
      state.isDrawerOpen = true; // Auto-open drawer when item is added
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateQuantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item) item.quantity = action.payload.quantity;
    },
    clearCart(state) {
      state.items = [];
    },
    toggleCartDrawer(state, action: PayloadAction<boolean | undefined>) {
      if (action.payload !== undefined) {
        state.isDrawerOpen = action.payload;
      } else {
        state.isDrawerOpen = !state.isDrawerOpen;
      }
    }
  }
});

export const { addItem, removeItem, updateQuantity, clearCart, toggleCartDrawer } = cartSlice.actions;
export default cartSlice.reducer;

