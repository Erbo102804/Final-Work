import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getPosts } from '../../services/api.js';

const plans = [
  { name: 'Старт',    speed: 10, price: 10000, color: '#22c55e' },
  { name: 'Базовый',  speed: 15, price: 15000, color: '#3b82f6' },
  { name: 'Стандарт', speed: 20, price: 20000, color: '#f59e0b' },
  { name: 'Бизнес',   speed: 25, price: 25000, color: '#e63946' },
];

const descriptions = [
  'Идеально для веб-сёрфинга и почты. Базовое подключение.',
  'Оптимально для семьи: видеозвонки, соцсети, HD-видео.',
  'Streaming в 4K и онлайн-игры без задержек.',
  'Максимальная скорость для бизнеса и удалённой работы.',
];

export const fetchTariffs = createAsyncThunk(
  'tariffs/fetchTariffs',
  async (_, { rejectWithValue }) => {
    try {
      const res = await getPosts();
      return res.data.slice(0, 4).map((post, idx) => ({
        id: post.id,
        ...plans[idx],
        description: descriptions[idx],
      }));
    } catch (e) {
      return rejectWithValue(e.message || 'Не удалось загрузить тарифы');
    }
  }
);

const tariffsSlice = createSlice({
  name: 'tariffs',
  initialState: {
    tariffs: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTariffs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTariffs.fulfilled, (state, action) => {
        state.loading = false;
        state.tariffs = action.payload;
      })
      .addCase(fetchTariffs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка загрузки тарифов';
      });
  },
});

export default tariffsSlice.reducer;
