import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const ADMIN_ACCOUNTS = [
  { login: 'admin', password: 'admin2024', name: 'Администратор' },
  { login: 'netvillage', password: 'nv2024', name: 'NetVillage Admin' },
];

export const login = createAsyncThunk(
  'auth/login',
  async (credentials, { getState, rejectWithValue }) => {
    const { login: l, password } = credentials;
    const admin = ADMIN_ACCOUNTS.find(
      (a) => a.login === l && a.password === password
    );
    if (admin) {
      return { role: 'admin', currentUser: { login: admin.login, name: admin.name } };
    }
    const clients = getState().clients.clients;
    const client = clients.find(
      (c) => c.login === l && c.password === password
    );
    if (client) {
      return { role: 'client', currentUser: client };
    }
    return rejectWithValue('Неверный логин или пароль');
  }
);

const initialState = {
  isAuthenticated: false,
  role: null,
  currentUser: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: () => initialState,
    updateCurrentUserStatus: (state, action) => {
      if (state.currentUser) {
        state.currentUser.status = action.payload;
      }
    },
    updateCurrentUser: (state, action) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload };
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.role = action.payload.role;
        state.currentUser = action.payload.currentUser;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка входа';
      });
  },
});

export const { logout, updateCurrentUserStatus, updateCurrentUser, clearError } =
  authSlice.actions;
export default authSlice.reducer;
