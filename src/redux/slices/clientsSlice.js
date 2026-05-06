import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getUsers, createUser, updateUser, deleteUser } from '../../services/api.js';
import { addDays } from '../../utils/helpers.js';

const tariffNames  = ['Старт', 'Базовый', 'Стандарт', 'Бизнес'];
const fees         = [10000, 15000, 20000, 25000];
const statuses     = ['active', 'suspended', 'expired'];
const tariffColors = ['#22c55e', '#3b82f6', '#f59e0b', '#e63946'];

const mapUserToClient = (user) => {
  const offset = ((user.id * 7) % 60) - 15;
  const d = new Date();
  d.setDate(d.getDate() + offset);
  const expiry = d.toISOString().split('T')[0];
  return {
    id: user.id,
    name: user.name,
    login: (user.username || `user${user.id}`).toLowerCase() + '_ppp',
    password: 'pass' + user.id + '2024',
    ip: '10.1.100.' + (user.id + 99),
    phone: user.phone,
    email: user.email,
    tariff: tariffNames[user.id % 4],
    tariffColor: tariffColors[user.id % 4],
    monthlyFee: fees[user.id % 4],
    status: statuses[user.id % 3],
    expiry,
    address: user.address?.city || '',
    comment: 'expire:' + expiry,
  };
};

export const fetchClients = createAsyncThunk(
  'clients/fetchClients',
  async (_, { rejectWithValue }) => {
    try {
      const res = await getUsers();
      return res.data.map(mapUserToClient);
    } catch (e) {
      return rejectWithValue(e.message || 'Не удалось загрузить клиентов');
    }
  }
);

export const addClient = createAsyncThunk(
  'clients/addClient',
  async (clientData, { getState, rejectWithValue }) => {
    try {
      const res = await createUser(clientData);
      const existing = getState().clients.clients;
      const nextId =
        res.data?.id && !existing.some((c) => c.id === res.data.id)
          ? res.data.id
          : existing.reduce((m, c) => Math.max(m, c.id), 0) + 1;
      return { ...clientData, id: nextId };
    } catch (e) {
      return rejectWithValue(e.message || 'Не удалось добавить клиента');
    }
  }
);

export const updateClient = createAsyncThunk(
  'clients/updateClient',
  async (client, { rejectWithValue }) => {
    try {
      await updateUser(client.id, client);
      return client;
    } catch (e) {
      return rejectWithValue(e.message || 'Не удалось обновить клиента');
    }
  }
);

export const deleteClient = createAsyncThunk(
  'clients/deleteClient',
  async (id, { rejectWithValue }) => {
    try {
      await deleteUser(id);
      return id;
    } catch (e) {
      return rejectWithValue(e.message || 'Не удалось удалить клиента');
    }
  }
);

const clientsSlice = createSlice({
  name: 'clients',
  initialState: {
    clients: [],
    loading: false,
    error: null,
    searchQuery: '',
    statusFilter: 'all',
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    activateClient: (state, action) => {
      const login = action.payload;
      const client = state.clients.find((c) => c.login === login);
      if (client) {
        client.status = 'active';
        client.expiry = addDays(30);
        client.comment = 'expire:' + client.expiry;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClients.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClients.fulfilled, (state, action) => {
        state.loading = false;
        state.clients = action.payload;
      })
      .addCase(fetchClients.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка загрузки';
      })
      .addCase(addClient.fulfilled, (state, action) => {
        state.clients.push(action.payload);
      })
      .addCase(addClient.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(updateClient.fulfilled, (state, action) => {
        const idx = state.clients.findIndex((c) => c.id === action.payload.id);
        if (idx !== -1) state.clients[idx] = action.payload;
      })
      .addCase(deleteClient.fulfilled, (state, action) => {
        state.clients = state.clients.filter((c) => c.id !== action.payload);
      });
  },
});

export const { setSearchQuery, setStatusFilter, activateClient } = clientsSlice.actions;
export default clientsSlice.reducer;
