import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Dealership } from '../../types';

interface DealershipsState {
  currentDealership: Dealership | null;
  allDealerships: Dealership[];
  loading: boolean;
  error: string | null;
}

const initialState: DealershipsState = {
  currentDealership: null,
  allDealerships: [],
  loading: false,
  error: null,
};

const dealershipsSlice = createSlice({
  name: 'dealerships',
  initialState,
  reducers: {
    setCurrentDealership: (state, action: PayloadAction<Dealership>) => {
      state.currentDealership = action.payload;
    },
    setDealerships: (state, action: PayloadAction<Dealership[]>) => {
      state.allDealerships = action.payload;
      // Set current dealership if not already set
      if (!state.currentDealership && action.payload.length > 0) {
        state.currentDealership = action.payload[0];
      }
    },
    updateDealershipSettings: (state, action: PayloadAction<Partial<Dealership['settings']>>) => {
      if (state.currentDealership) {
        state.currentDealership.settings = {
          ...state.currentDealership.settings,
          ...action.payload,
        };
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setCurrentDealership,
  setDealerships,
  updateDealershipSettings,
  setLoading,
  setError,
} = dealershipsSlice.actions;

// Selectors
export const selectCurrentDealership = (state: { dealerships: DealershipsState }) => 
  state.dealerships.currentDealership;
export const selectAllDealerships = (state: { dealerships: DealershipsState }) => 
  state.dealerships.allDealerships;

export default dealershipsSlice.reducer;
