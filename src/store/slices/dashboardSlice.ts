import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DashboardMetrics } from '../../types';

interface DashboardState {
  metrics: DashboardMetrics | null;
  loading: boolean;
  error: string | null;
  refreshInterval: number; // in seconds
  lastUpdated: string | null;
}

const initialState: DashboardState = {
  metrics: null,
  loading: false,
  error: null,
  refreshInterval: 60, // Default to 60 seconds
  lastUpdated: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setMetrics: (state, action: PayloadAction<DashboardMetrics>) => {
      state.metrics = action.payload;
      state.lastUpdated = new Date().toISOString();
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
    setRefreshInterval: (state, action: PayloadAction<number>) => {
      state.refreshInterval = action.payload;
    },
    updateMetric: (
      state,
      action: PayloadAction<{ key: keyof DashboardMetrics; value: any }>
    ) => {
      if (state.metrics) {
        (state.metrics as any)[action.payload.key] = action.payload.value;
      }
    },
  },
});

export const {
  setMetrics,
  setLoading,
  setError,
  setRefreshInterval,
  updateMetric,
} = dashboardSlice.actions;

// Selectors
export const selectDashboardMetrics = (state: { dashboard: DashboardState }) => 
  state.dashboard.metrics;
export const selectDashboardLoading = (state: { dashboard: DashboardState }) => 
  state.dashboard.loading;
export const selectLastUpdated = (state: { dashboard: DashboardState }) => 
  state.dashboard.lastUpdated;

export default dashboardSlice.reducer;
