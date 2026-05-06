import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice.js';
import clientsReducer from './slices/clientsSlice.js';
import tariffsReducer from './slices/tariffsSlice.js';
import paymentsReducer from './slices/paymentsSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    clients: clientsReducer,
    tariffs: tariffsReducer,
    payments: paymentsReducer,
  },
});

export default store;
