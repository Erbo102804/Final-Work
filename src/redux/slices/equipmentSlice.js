import { createSlice, createAsyncThunk, nanoid } from '@reduxjs/toolkit';
import { getPosts } from '../../services/api.js';

/* Static catalog — looks like a real ISP equipment lineup */
const CATALOG = [
  {
    id: 'mt-htap-ac3',
    category: 'router',
    brand: 'MikroTik',
    model: 'hAP ac³',
    title: 'Wi-Fi роутер для дома',
    description:
      'Двухдиапазонный AC1200 роутер с 5 портами Gigabit. Идеален для квартиры и небольшого офиса.',
    specs: ['Wi-Fi 5 · AC1200', 'Gigabit ×5', 'RouterOS L4', 'USB 3.0'],
    color: '#5b8def',
    price: 38000,
    leasePrice: 1500,
    icon: '📶',
    badge: 'Популярный',
  },
  {
    id: 'mt-audience',
    category: 'mesh',
    brand: 'MikroTik',
    model: 'Audience',
    title: 'Mesh-система для большой квартиры',
    description:
      'Трёхдиапазонный mesh с покрытием до 200 м². Бесшовный роуминг между точками.',
    specs: ['Wi-Fi 5 Tri-band', 'Mesh готов', 'до 200 м²', 'Up to 4 узлов'],
    color: '#9d6cff',
    price: 78000,
    leasePrice: 3200,
    icon: '🌐',
    badge: 'Для коттеджа',
  },
  {
    id: 'tp-archer-ax73',
    category: 'router',
    brand: 'TP-Link',
    model: 'Archer AX73',
    title: 'Wi-Fi 6 роутер AX5400',
    description:
      'Современный Wi-Fi 6, до 200 устройств одновременно, OFDMA и MU-MIMO 4×4.',
    specs: ['Wi-Fi 6 · AX5400', 'Gigabit ×4', 'OFDMA', 'OneMesh'],
    color: '#2dd47a',
    price: 62000,
    leasePrice: 2400,
    icon: '🚀',
    badge: 'Wi-Fi 6',
  },
  {
    id: 'mt-cap-ax',
    category: 'ap',
    brand: 'MikroTik',
    model: 'cAP ax',
    title: 'Точка доступа Wi-Fi 6',
    description:
      'Потолочная точка доступа корпоративного класса. Подходит для офиса до 80 устройств.',
    specs: ['Wi-Fi 6 · AX1800', 'PoE-in', 'CAPsMAN', 'Стена/потолок'],
    color: '#ff7a59',
    price: 45000,
    leasePrice: 1800,
    icon: '📡',
  },
  {
    id: 'hik-cam-3mp',
    category: 'camera',
    brand: 'Hikvision',
    model: 'DS-2CD2T35',
    title: 'IP-камера 3 Мп',
    description:
      'Уличная цилиндрическая камера, ИК-подсветка до 30 м, ночная съёмка, защита IP67.',
    specs: ['3 Мп · 1920p', 'ИК до 30 м', 'IP67', 'PoE'],
    color: '#5b8def',
    price: 32000,
    leasePrice: 1200,
    icon: '📷',
    badge: 'Видео-наблюдение',
  },
  {
    id: 'ubnt-loco-m5',
    category: 'antenna',
    brand: 'Ubiquiti',
    model: 'NanoStation Loco M5',
    title: 'Радиомост 5 ГГц',
    description:
      'Точка-точка соединение между двумя зданиями на расстоянии до 10 км. Готовый комплект.',
    specs: ['5 ГГц · 150 Мбит/с', 'до 10 км', 'PoE', 'AirMAX'],
    color: '#ffb336',
    price: 28000,
    leasePrice: 1100,
    icon: '🛰',
  },
  {
    id: 'gpon-ont-1ge',
    category: 'ont',
    brand: 'Huawei',
    model: 'EchoLife HG8245',
    title: 'GPON ONT терминал',
    description:
      'Оптический терминал для подключения к городской GPON-сети с встроенным Wi-Fi.',
    specs: ['GPON · 1.25/2.5 Гбит/с', 'Wi-Fi 4', 'Gigabit ×4', 'VoIP'],
    color: '#2dd47a',
    price: 18000,
    leasePrice: 600,
    icon: '🔌',
  },
  {
    id: 'cable-cat6-100',
    category: 'cable',
    brand: 'NetVillage',
    model: 'Cat6 STP · 100 м',
    title: 'Кабель Cat6 STP, бухта',
    description:
      'Экранированный кабель категории 6 для прокладки в квартире или офисе. Поддержка Gigabit.',
    specs: ['Cat6 STP', 'бухта 100 м', 'до 1 Гбит/с', 'до 100 м'],
    color: '#9595af',
    price: 15000,
    leasePrice: null,
    icon: '🧵',
  },
];

export const SERVICES = [
  { id: 'install_pppoe',  title: 'Подключение PPPoE',     duration: '1–2 ч',  price: 5000 },
  { id: 'install_router', title: 'Установка роутера',     duration: '1 ч',    price: 4000 },
  { id: 'install_camera', title: 'Установка IP-камеры',   duration: '2–3 ч',  price: 8000 },
  { id: 'install_mesh',   title: 'Настройка Mesh-сети',   duration: '2 ч',    price: 6000 },
  { id: 'cabling',        title: 'Прокладка кабеля',      duration: 'от 2 ч', price: 3000 },
  { id: 'diagnostics',    title: 'Выезд диагностики',     duration: '1 ч',    price: 3500 },
];

/* ===== Async ===== */

export const fetchEquipment = createAsyncThunk(
  'equipment/fetchEquipment',
  async (_, { rejectWithValue }) => {
    // simulate fetch — give the impression of a real call
    try {
      await getPosts();
      return CATALOG;
    } catch (e) {
      return rejectWithValue(e.message || 'Не удалось загрузить каталог');
    }
  }
);

const initialRequests = [
  {
    id: nanoid(8),
    clientName: 'Иван Петров',
    clientLogin: 'ivan_ppp',
    phone: '+7 707 123 4567',
    address: 'г. Алматы, мкр. Аксай-3, дом 14, кв. 22',
    equipmentId: 'mt-htap-ac3',
    serviceId: 'install_router',
    note: 'Желательно вечером после 18:00.',
    status: 'pending',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: nanoid(8),
    clientName: 'ТОО "Бета Group"',
    clientLogin: 'beta_office',
    phone: '+7 727 555 0101',
    address: 'г. Алматы, ул. Желтоксан, 116, офис 305',
    equipmentId: 'mt-cap-ax',
    serviceId: 'install_pppoe',
    note: 'Нужны 2 точки доступа на этаже.',
    status: 'in_progress',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

const equipmentSlice = createSlice({
  name: 'equipment',
  initialState: {
    catalog: [],
    loading: false,
    error: null,
    categoryFilter: 'all',
    requests: initialRequests,
    requestStatusFilter: 'all',
  },
  reducers: {
    setCategoryFilter: (state, action) => {
      state.categoryFilter = action.payload;
    },
    setRequestStatusFilter: (state, action) => {
      state.requestStatusFilter = action.payload;
    },
    submitRequest: {
      prepare: (payload) => ({
        payload: {
          id: nanoid(8),
          status: 'pending',
          createdAt: new Date().toISOString(),
          ...payload,
        },
      }),
      reducer: (state, action) => {
        state.requests.unshift(action.payload);
      },
    },
    updateRequestStatus: (state, action) => {
      const { id, status } = action.payload;
      const r = state.requests.find((x) => x.id === id);
      if (r) r.status = status;
    },
    deleteRequest: (state, action) => {
      state.requests = state.requests.filter((r) => r.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEquipment.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchEquipment.fulfilled, (s, a) => {
        s.loading = false;
        s.catalog = a.payload;
      })
      .addCase(fetchEquipment.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      });
  },
});

export const getRequestStatusLabel = (s) => {
  switch (s) {
    case 'pending':     return 'Новая';
    case 'in_progress': return 'В работе';
    case 'completed':   return 'Выполнена';
    case 'rejected':    return 'Отклонена';
    default:            return s || '—';
  }
};

export const getRequestStatusClass = (s) => {
  switch (s) {
    case 'pending':     return 'badge-info';
    case 'in_progress': return 'badge-warning';
    case 'completed':   return 'badge-success';
    case 'rejected':    return 'badge-danger';
    default:            return 'badge-info';
  }
};

export const {
  setCategoryFilter,
  setRequestStatusFilter,
  submitRequest,
  updateRequestStatus,
  deleteRequest,
} = equipmentSlice.actions;

export default equipmentSlice.reducer;
