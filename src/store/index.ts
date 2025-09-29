import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import authSlice from './slices/authSlice';
import uiSlice from './slices/uiSlice';
import dashboardSlice from './slices/dashboardSlice';
import applicationsSlice from './slices/applicationsSlice';
import platformSlice from './slices/platformSlice';
import aiDmsSlice from './slices/aiDmsSlice';
import dmsSlice from './slices/dmsSlice';
import crmSlice from './slices/crmSlice';
import serviceSlice from './slices/serviceSlice';
import analyticsSlice from './slices/analyticsSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    ui: uiSlice,
    dashboard: dashboardSlice,
    applications: applicationsSlice,
    platform: platformSlice,
    dms: dmsSlice,
    crm: crmSlice,
    service: serviceSlice,
    analytics: analyticsSlice,
    aiDms: aiDmsSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['applications/addApplication'],
        // Ignore these field paths in all actions
        ignoredActionPaths: ['meta.arg', 'payload.timestamp'],
        // Ignore these paths in the state
        ignoredPaths: ['applications.items'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks for use throughout the app
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
