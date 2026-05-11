import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice.js';
import clientsReducer from './slices/clientsSlice.js';
import tariffsReducer from './slices/tariffsSlice.js';
import paymentsReducer from './slices/paymentsSlice.js';
import equipmentReducer from './slices/equipmentSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    clients: clientsReducer,
    tariffs: tariffsReducer,
    payments: paymentsReducer,
    equipment: equipmentReducer,
  },
});

export default store;
