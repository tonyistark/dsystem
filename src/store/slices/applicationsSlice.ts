import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Application, ApplicationStatus } from '../../types';

interface ApplicationsState {
  items: Application[];
  selectedApplication: Application | null;
  loading: boolean;
  error: string | null;
  filters: {
    status: ApplicationStatus | 'all';
    searchTerm: string;
    dateRange: {
      start: string | null;
      end: string | null;
    };
  };
  pagination: {
    page: number;
    pageSize: number;
    total: number;
  };
}

const initialState: ApplicationsState = {
  items: [],
  selectedApplication: null,
  loading: false,
  error: null,
  filters: {
    status: 'all',
    searchTerm: '',
    dateRange: {
      start: null,
      end: null,
    },
  },
  pagination: {
    page: 1,
    pageSize: 20,
    total: 0,
  },
};

const applicationsSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {
    setApplications: (state, action: PayloadAction<Application[]>) => {
      state.items = action.payload;
      state.loading = false;
    },
    addApplication: (state, action: PayloadAction<Application>) => {
      state.items.unshift(action.payload);
      state.pagination.total += 1;
    },
    updateApplication: (state, action: PayloadAction<Application>) => {
      const index = state.items.findIndex(app => app.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
      if (state.selectedApplication?.id === action.payload.id) {
        state.selectedApplication = action.payload;
      }
    },
    selectApplication: (state, action: PayloadAction<Application | null>) => {
      state.selectedApplication = action.payload;
    },
    updateApplicationStatus: (
      state,
      action: PayloadAction<{ id: string; status: ApplicationStatus }>
    ) => {
      const application = state.items.find(app => app.id === action.payload.id);
      if (application) {
        application.status = action.payload.status;
        application.updatedAt = new Date().toISOString();
      }
      if (state.selectedApplication?.id === action.payload.id) {
        state.selectedApplication.status = action.payload.status;
        state.selectedApplication.updatedAt = new Date().toISOString();
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
    setFilters: (state, action: PayloadAction<Partial<ApplicationsState['filters']>>) => {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };
      state.pagination.page = 1; // Reset to first page when filters change
    },
    setPagination: (state, action: PayloadAction<Partial<ApplicationsState['pagination']>>) => {
      state.pagination = {
        ...state.pagination,
        ...action.payload,
      };
    },
    clearSelectedApplication: (state) => {
      state.selectedApplication = null;
    },
  },
});

export const {
  setApplications,
  addApplication,
  updateApplication,
  selectApplication,
  updateApplicationStatus,
  setLoading,
  setError,
  setFilters,
  setPagination,
  clearSelectedApplication,
} = applicationsSlice.actions;

// Selectors
export const selectAllApplications = (state: { applications: ApplicationsState }) => state.applications.items;
export const selectApplicationById = (id: string) => (state: { applications: ApplicationsState }) =>
  state.applications.items.find(app => app.id === id);
export const selectFilteredApplications = (state: { applications: ApplicationsState }) => {
  const { items, filters } = state.applications;
  
  return items.filter(app => {
    // Status filter
    if (filters.status !== 'all' && app.status !== filters.status) {
      return false;
    }
    
    // Search filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      const fullName = `${app.applicant.firstName} ${app.applicant.lastName}`.toLowerCase();
      if (!fullName.includes(searchLower) && !app.id.toLowerCase().includes(searchLower)) {
        return false;
      }
    }
    
    // Date range filter
    if (filters.dateRange.start && new Date(app.createdAt) < new Date(filters.dateRange.start)) {
      return false;
    }
    if (filters.dateRange.end && new Date(app.createdAt) > new Date(filters.dateRange.end)) {
      return false;
    }
    
    return true;
  });
};

export default applicationsSlice.reducer;
