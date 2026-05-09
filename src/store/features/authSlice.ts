import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, UserProfile } from '../../types';

const initialState: AuthState = {
  user: null,
  token: null,
  status: 'unauthenticated'
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess(state, action: PayloadAction<{ token: string; user: UserProfile }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.status = 'authenticated';
    },
    logout(state) {
      state.token = null;
      state.user = null;
      state.status = 'unauthenticated';
    }
  }
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
