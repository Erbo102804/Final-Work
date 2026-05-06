import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getComments } from '../../services/api.js';
import { activateClient } from './clientsSlice.js';
import { updateCurrentUserStatus } from './authSlice.js';
import { addDays } from '../../utils/helpers.js';

const paymentStatuses = ['paid', 'pending', 'failed', 'paid', 'paid'];
const amounts = [10000, 15000, 20000, 25000];

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const fetchPayments = createAsyncThunk(
  'payments/fetchPayments',
  async (_, { getState, rejectWithValue }) => {
    try {
      const res = await getComments();
      const clients = getState().clients.clients;
      const today = new Date();
      return res.data.slice(0, 20).map((c, i) => {
        const linkedClient = clients.length ? clients[i % clients.length] : null;
        const dayOffset = -((c.id * 5) % 90);
        const d = new Date(today);
        d.setDate(d.getDate() + dayOffset);
        return {
          id: c.id,
          clientName: linkedClient?.name || (c.name || '').slice(0, 30),
          clientLogin: linkedClient?.login || 'user' + c.postId + '_ppp',
          amount: linkedClient?.monthlyFee || amounts[c.id % 4],
          status: paymentStatuses[c.id % 5],
          date: d.toISOString().split('T')[0],
          method: c.id % 2 === 0 ? 'Kaspi Pay' : 'Наличные',
          processing: false,
          processingStep: '',
        };
      });
    } catch (e) {
      return rejectWithValue(e.message || 'Не удалось загрузить платежи');
    }
  }
);

export const processPayment = createAsyncThunk(
  'payments/processPayment',
  async (paymentId, { dispatch, getState }) => {
    const payment = getState().payments.payments.find((p) => p.id === paymentId);
    if (!payment) return;
    const expiry = addDays(30);

    dispatch(
      setProcessingStep({
        id: paymentId,
        step: '⏳ Обрабатываем оплату Kaspi Pay...',
      })
    );
    await delay(1500);

    dispatch(markPaymentPaid(paymentId));

    dispatch(
      setProcessingStep({
        id: paymentId,
        step: `⚡ /ppp/secret set disabled=no comment=expire:${expiry}`,
      })
    );
    await delay(1000);

    dispatch(activateClient(payment.clientLogin));

    const role = getState().auth.role;
    const currentUser = getState().auth.currentUser;
    if (role === 'client' && currentUser?.login === payment.clientLogin) {
      dispatch(updateCurrentUserStatus('active'));
    }

    dispatch(clearProcessing(paymentId));
    return paymentId;
  }
);

const paymentsSlice = createSlice({
  name: 'payments',
  initialState: {
    payments: [],
    loading: false,
    error: null,
    filter: 'all',
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    markPaymentPaid: (state, action) => {
      const p = state.payments.find((x) => x.id === action.payload);
      if (p) p.status = 'paid';
    },
    setProcessingStep: (state, action) => {
      const { id, step } = action.payload;
      const p = state.payments.find((x) => x.id === id);
      if (p) {
        p.processing = true;
        p.processingStep = step;
      }
    },
    clearProcessing: (state, action) => {
      const p = state.payments.find((x) => x.id === action.payload);
      if (p) {
        p.processing = false;
        p.processingStep = '';
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPayments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPayments.fulfilled, (state, action) => {
        state.loading = false;
        state.payments = action.payload;
      })
      .addCase(fetchPayments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка загрузки платежей';
      });
  },
});

export const { setFilter, markPaymentPaid, setProcessingStep, clearProcessing } =
  paymentsSlice.actions;
export default paymentsSlice.reducer;
