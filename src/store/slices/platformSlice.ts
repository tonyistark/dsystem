import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit';
import { 
  DealerOrganization, 
  User, 
  PlatformModule, 
  DashboardWidget,
  MarketplaceApp,
  DataProduct 
} from '../../types/platform';

interface PlatformState {
  // Current session
  currentUser: User | null;
  currentOrganization: DealerOrganization | null;
  currentDepartment: string | null;
  
  // Platform modules
  availableModules: PlatformModule[];
  activeModules: PlatformModule[];
  modulePermissions: Record<string, boolean>;
  
  // Dashboard
  dashboardWidgets: DashboardWidget[];
  dashboardLayout: 'grid' | 'list' | 'custom';
  
  // Marketplace
  marketplaceApps: MarketplaceApp[];
  installedApps: MarketplaceApp[];
  
  // Data marketplace
  dataProducts: DataProduct[];
  subscribedData: DataProduct[];
  
  // Navigation
  currentModule: string | null;
  navigationHistory: string[];
  
  // UI state
  sidebarCollapsed: boolean;
  theme: 'light' | 'dark' | 'auto';
  loading: boolean;
  notifications: PlatformNotification[];
  
  // Multi-tenant
  organizations: DealerOrganization[];
  switchingOrganization: boolean;
}

interface PlatformNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  module?: string;
  actions?: NotificationAction[];
  read: boolean;
  createdAt: string;
  expiresAt?: string;
}

interface NotificationAction {
  label: string;
  action: string;
  primary?: boolean;
}

const initialState: PlatformState = {
  currentUser: null,
  currentOrganization: null,
  currentDepartment: null,
  availableModules: [],
  activeModules: [],
  modulePermissions: {},
  dashboardWidgets: [],
  dashboardLayout: 'grid',
  marketplaceApps: [],
  installedApps: [],
  dataProducts: [],
  subscribedData: [],
  currentModule: null,
  navigationHistory: [],
  sidebarCollapsed: false,
  theme: 'light',
  loading: false,
  notifications: [],
  organizations: [],
  switchingOrganization: false,
};

const platformSlice = createSlice({
  name: 'platform',
  initialState,
  reducers: {
    // User and organization management
    setCurrentUser: (state, action: PayloadAction<User>) => {
      state.currentUser = action.payload;
    },
    
    setCurrentOrganization: (state, action: PayloadAction<DealerOrganization>) => {
      state.currentOrganization = action.payload;
      state.switchingOrganization = false;
    },
    
    setCurrentDepartment: (state, action: PayloadAction<string>) => {
      state.currentDepartment = action.payload;
    },
    
    setSwitchingOrganization: (state, action: PayloadAction<boolean>) => {
      state.switchingOrganization = action.payload;
    },
    
    setOrganizations: (state, action: PayloadAction<DealerOrganization[]>) => {
      state.organizations = action.payload;
    },
    
    // Module management
    setAvailableModules: (state, action: PayloadAction<PlatformModule[]>) => {
      state.availableModules = action.payload;
    },
    
    setActiveModules: (state, action: PayloadAction<PlatformModule[]>) => {
      state.activeModules = action.payload;
    },
    
    activateModule: (state, action: PayloadAction<string>) => {
      const module = state.availableModules.find(m => m.id === action.payload);
      if (module && !state.activeModules.find(m => m.id === action.payload)) {
        state.activeModules.push(module);
      }
    },
    
    deactivateModule: (state, action: PayloadAction<string>) => {
      state.activeModules = state.activeModules.filter(m => m.id !== action.payload);
    },
    
    setModulePermissions: (state, action: PayloadAction<Record<string, boolean>>) => {
      state.modulePermissions = action.payload;
    },
    
    // Dashboard management
    setDashboardWidgets: (state, action: PayloadAction<DashboardWidget[]>) => {
      state.dashboardWidgets = action.payload;
    },
    
    addDashboardWidget: (state, action: PayloadAction<DashboardWidget>) => {
      state.dashboardWidgets.push(action.payload);
    },
    
    removeDashboardWidget: (state, action: PayloadAction<string>) => {
      state.dashboardWidgets = state.dashboardWidgets.filter(w => w.id !== action.payload);
    },
    
    updateDashboardWidget: (state, action: PayloadAction<{ id: string; updates: Partial<DashboardWidget> }>) => {
      const { id, updates } = action.payload;
      const widget = state.dashboardWidgets.find(w => w.id === id);
      if (widget) {
        Object.assign(widget, updates);
      }
    },
    
    setDashboardLayout: (state, action: PayloadAction<'grid' | 'list' | 'custom'>) => {
      state.dashboardLayout = action.payload;
    },
    
    // Marketplace management
    setMarketplaceApps: (state, action: PayloadAction<MarketplaceApp[]>) => {
      state.marketplaceApps = action.payload;
    },
    
    setInstalledApps: (state, action: PayloadAction<MarketplaceApp[]>) => {
      state.installedApps = action.payload;
    },
    
    installApp: (state, action: PayloadAction<MarketplaceApp>) => {
      if (!state.installedApps.find(app => app.id === action.payload.id)) {
        state.installedApps.push(action.payload);
      }
    },
    
    uninstallApp: (state, action: PayloadAction<string>) => {
      state.installedApps = state.installedApps.filter(app => app.id !== action.payload);
    },
    
    // Data marketplace
    setDataProducts: (state, action: PayloadAction<DataProduct[]>) => {
      state.dataProducts = action.payload;
    },
    
    setSubscribedData: (state, action: PayloadAction<DataProduct[]>) => {
      state.subscribedData = action.payload;
    },
    
    subscribeToDataProduct: (state, action: PayloadAction<DataProduct>) => {
      if (!state.subscribedData.find(product => product.id === action.payload.id)) {
        state.subscribedData.push(action.payload);
      }
    },
    
    unsubscribeFromDataProduct: (state, action: PayloadAction<string>) => {
      state.subscribedData = state.subscribedData.filter(product => product.id !== action.payload);
    },
    
    // Navigation
    setCurrentModule: (state, action: PayloadAction<string | null>) => {
      if (state.currentModule && action.payload !== state.currentModule) {
        state.navigationHistory.push(state.currentModule);
        // Keep only last 10 items in history
        if (state.navigationHistory.length > 10) {
          state.navigationHistory = state.navigationHistory.slice(-10);
        }
      }
      state.currentModule = action.payload;
    },
    
    navigateBack: (state) => {
      const previousModule = state.navigationHistory.pop();
      if (previousModule) {
        state.currentModule = previousModule;
      }
    },
    
    clearNavigationHistory: (state) => {
      state.navigationHistory = [];
    },
    
    // UI state
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
    },
    
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    
    setTheme: (state, action: PayloadAction<'light' | 'dark' | 'auto'>) => {
      state.theme = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    // Notifications
    addNotification: (state, action: PayloadAction<Omit<PlatformNotification, 'id' | 'read' | 'createdAt'>>) => {
      const notification: PlatformNotification = {
        ...action.payload,
        id: Date.now().toString(),
        read: false,
        createdAt: new Date().toISOString(),
      };
      state.notifications.unshift(notification);
      
      // Keep only last 50 notifications
      if (state.notifications.length > 50) {
        state.notifications = state.notifications.slice(0, 50);
      }
    },
    
    markNotificationRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find(n => n.id === action.payload);
      if (notification) {
        notification.read = true;
      }
    },
    
    markAllNotificationsRead: (state) => {
      state.notifications.forEach(notification => {
        notification.read = true;
      });
    },
    
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload);
    },
    
    clearNotifications: (state) => {
      state.notifications = [];
    },
    
    // Cleanup expired notifications
    cleanupNotifications: (state) => {
      const now = new Date().toISOString();
      state.notifications = state.notifications.filter(n => 
        !n.expiresAt || n.expiresAt > now
      );
    },
    
    // Reset state (for logout)
    resetPlatformState: () => initialState,
  },
});

export const {
  setCurrentUser,
  setCurrentOrganization,
  setCurrentDepartment,
  setSwitchingOrganization,
  setOrganizations,
  setAvailableModules,
  setActiveModules,
  activateModule,
  deactivateModule,
  setModulePermissions,
  setDashboardWidgets,
  addDashboardWidget,
  removeDashboardWidget,
  updateDashboardWidget,
  setDashboardLayout,
  setMarketplaceApps,
  setInstalledApps,
  installApp,
  uninstallApp,
  setDataProducts,
  setSubscribedData,
  subscribeToDataProduct,
  unsubscribeFromDataProduct,
  setCurrentModule,
  navigateBack,
  clearNavigationHistory,
  setSidebarCollapsed,
  toggleSidebar,
  setTheme,
  setLoading,
  addNotification,
  markNotificationRead,
  markAllNotificationsRead,
  removeNotification,
  clearNotifications,
  cleanupNotifications,
  resetPlatformState,
} = platformSlice.actions;

// Selectors
export const selectCurrentUser = (state: { platform: PlatformState }) => state.platform.currentUser;
export const selectCurrentOrganization = (state: { platform: PlatformState }) => state.platform.currentOrganization;
export const selectCurrentDepartment = (state: { platform: PlatformState }) => state.platform.currentDepartment;
export const selectActiveModules = (state: { platform: PlatformState }) => state.platform.activeModules;
export const selectModulePermissions = (state: { platform: PlatformState }) => state.platform.modulePermissions;
export const selectDashboardWidgets = (state: { platform: PlatformState }) => state.platform.dashboardWidgets;
export const selectCurrentModule = (state: { platform: PlatformState }) => state.platform.currentModule;
export const selectSidebarCollapsed = (state: { platform: PlatformState }) => state.platform.sidebarCollapsed;
export const selectTheme = (state: { platform: PlatformState }) => state.platform.theme;
export const selectNotifications = (state: { platform: PlatformState }) => state.platform.notifications;
// Memoized selector to prevent unnecessary re-renders
export const selectUnreadNotifications = createSelector(
  [selectNotifications],
  (notifications) => notifications.filter(n => !n.read)
);
export const selectInstalledApps = (state: { platform: PlatformState }) => state.platform.installedApps;
export const selectSubscribedData = (state: { platform: PlatformState }) => state.platform.subscribedData;

export default platformSlice.reducer;
