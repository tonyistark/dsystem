import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  DMSProvider, 
  DMSConnector, 
  DMSSyncLog, 
  DMSDataConflict, 
  DMSIntegrationStatus,
  DMSWebhook,
  DMSAuditLog,
  DMSPerformanceMetrics,
  DMSHealthCheck,
  DMSMigration
} from '../../types/dms';

interface DMSState {
  // Providers and Connectors
  availableConnectors: DMSConnector[];
  installedProviders: DMSProvider[];
  activeProvider: DMSProvider | null;
  
  // Sync Management
  syncLogs: DMSSyncLog[];
  activeSyncs: DMSSyncLog[];
  syncHistory: DMSSyncLog[];
  
  // Data Conflicts
  conflicts: DMSDataConflict[];
  unresolvedConflicts: DMSDataConflict[];
  
  // Integration Status
  integrationStatus: DMSIntegrationStatus[];
  overallHealth: 'healthy' | 'warning' | 'error' | 'disconnected';
  
  // Webhooks
  webhooks: DMSWebhook[];
  
  // Audit and Monitoring
  auditLogs: DMSAuditLog[];
  performanceMetrics: DMSPerformanceMetrics[];
  healthChecks: DMSHealthCheck[];
  
  // Migrations
  migrations: DMSMigration[];
  activeMigration: DMSMigration | null;
  
  // UI State
  selectedProvider: string | null;
  syncInProgress: boolean;
  loading: boolean;
  error: string | null;
  
  // Settings
  globalSyncSettings: {
    autoResolveConflicts: boolean;
    enableRealTimeSync: boolean;
    maxConcurrentSyncs: number;
    syncRetentionDays: number;
    notificationSettings: {
      syncComplete: boolean;
      syncErrors: boolean;
      conflicts: boolean;
      healthIssues: boolean;
    };
  };
}

const initialState: DMSState = {
  availableConnectors: [],
  installedProviders: [],
  activeProvider: null,
  syncLogs: [],
  activeSyncs: [],
  syncHistory: [],
  conflicts: [],
  unresolvedConflicts: [],
  integrationStatus: [],
  overallHealth: 'disconnected',
  webhooks: [],
  auditLogs: [],
  performanceMetrics: [],
  healthChecks: [],
  migrations: [],
  activeMigration: null,
  selectedProvider: null,
  syncInProgress: false,
  loading: false,
  error: null,
  globalSyncSettings: {
    autoResolveConflicts: false,
    enableRealTimeSync: true,
    maxConcurrentSyncs: 3,
    syncRetentionDays: 30,
    notificationSettings: {
      syncComplete: true,
      syncErrors: true,
      conflicts: true,
      healthIssues: true,
    },
  },
};

const dmsSlice = createSlice({
  name: 'dms',
  initialState,
  reducers: {
    // Connectors and Providers
    setAvailableConnectors: (state, action: PayloadAction<DMSConnector[]>) => {
      state.availableConnectors = action.payload;
    },
    
    addConnector: (state, action: PayloadAction<DMSConnector>) => {
      state.availableConnectors.push(action.payload);
    },
    
    setInstalledProviders: (state, action: PayloadAction<DMSProvider[]>) => {
      state.installedProviders = action.payload;
    },
    
    addProvider: (state, action: PayloadAction<DMSProvider>) => {
      state.installedProviders.push(action.payload);
    },
    
    updateProvider: (state, action: PayloadAction<{ id: string; updates: Partial<DMSProvider> }>) => {
      const { id, updates } = action.payload;
      const provider = state.installedProviders.find(p => p.id === id);
      if (provider) {
        Object.assign(provider, updates);
      }
    },
    
    removeProvider: (state, action: PayloadAction<string>) => {
      state.installedProviders = state.installedProviders.filter(p => p.id !== action.payload);
      if (state.activeProvider?.id === action.payload) {
        state.activeProvider = null;
      }
    },
    
    setActiveProvider: (state, action: PayloadAction<DMSProvider | null>) => {
      state.activeProvider = action.payload;
    },
    
    // Sync Management
    addSyncLog: (state, action: PayloadAction<DMSSyncLog>) => {
      state.syncLogs.unshift(action.payload);
      if (action.payload.status === 'running') {
        state.activeSyncs.push(action.payload);
      }
      
      // Keep only recent logs
      if (state.syncLogs.length > 1000) {
        state.syncLogs = state.syncLogs.slice(0, 1000);
      }
    },
    
    updateSyncLog: (state, action: PayloadAction<{ id: string; updates: Partial<DMSSyncLog> }>) => {
      const { id, updates } = action.payload;
      
      // Update in main logs
      const logIndex = state.syncLogs.findIndex(log => log.id === id);
      if (logIndex !== -1) {
        Object.assign(state.syncLogs[logIndex], updates);
      }
      
      // Update in active syncs
      const activeIndex = state.activeSyncs.findIndex(log => log.id === id);
      if (activeIndex !== -1) {
        if (updates.status && updates.status !== 'running') {
          // Move to history if completed
          state.syncHistory.unshift(state.activeSyncs[activeIndex]);
          state.activeSyncs.splice(activeIndex, 1);
        } else {
          Object.assign(state.activeSyncs[activeIndex], updates);
        }
      }
    },
    
    clearSyncHistory: (state) => {
      state.syncHistory = [];
    },
    
    // Conflicts
    addConflict: (state, action: PayloadAction<DMSDataConflict>) => {
      state.conflicts.unshift(action.payload);
      if (!action.payload.resolvedAt) {
        state.unresolvedConflicts.unshift(action.payload);
      }
    },
    
    resolveConflict: (state, action: PayloadAction<{ 
      id: string; 
      resolution: 'use_platform' | 'use_dms' | 'merge' | 'manual';
      resolvedBy: string;
    }>) => {
      const { id, resolution, resolvedBy } = action.payload;
      const resolvedAt = new Date().toISOString();
      
      // Update in main conflicts
      const conflict = state.conflicts.find(c => c.id === id);
      if (conflict) {
        conflict.resolvedAt = resolvedAt;
        conflict.resolution = resolution;
        conflict.resolvedBy = resolvedBy;
      }
      
      // Remove from unresolved
      state.unresolvedConflicts = state.unresolvedConflicts.filter(c => c.id !== id);
    },
    
    clearResolvedConflicts: (state) => {
      state.conflicts = state.conflicts.filter(c => !c.resolvedAt);
    },
    
    // Integration Status
    setIntegrationStatus: (state, action: PayloadAction<DMSIntegrationStatus[]>) => {
      state.integrationStatus = action.payload;
      
      // Update overall health
      if (action.payload.length === 0) {
        state.overallHealth = 'disconnected';
      } else {
        const hasError = action.payload.some(status => status.status === 'error');
        const hasWarning = action.payload.some(status => status.status === 'warning');
        
        if (hasError) {
          state.overallHealth = 'error';
        } else if (hasWarning) {
          state.overallHealth = 'warning';
        } else {
          state.overallHealth = 'healthy';
        }
      }
    },
    
    updateIntegrationStatus: (state, action: PayloadAction<{ 
      providerId: string; 
      updates: Partial<DMSIntegrationStatus> 
    }>) => {
      const { providerId, updates } = action.payload;
      const status = state.integrationStatus.find(s => s.providerId === providerId);
      if (status) {
        Object.assign(status, updates);
      }
    },
    
    // Webhooks
    setWebhooks: (state, action: PayloadAction<DMSWebhook[]>) => {
      state.webhooks = action.payload;
    },
    
    addWebhook: (state, action: PayloadAction<DMSWebhook>) => {
      state.webhooks.push(action.payload);
    },
    
    updateWebhook: (state, action: PayloadAction<{ id: string; updates: Partial<DMSWebhook> }>) => {
      const { id, updates } = action.payload;
      const webhook = state.webhooks.find(w => w.id === id);
      if (webhook) {
        Object.assign(webhook, updates);
      }
    },
    
    removeWebhook: (state, action: PayloadAction<string>) => {
      state.webhooks = state.webhooks.filter(w => w.id !== action.payload);
    },
    
    // Audit Logs
    addAuditLog: (state, action: PayloadAction<DMSAuditLog>) => {
      state.auditLogs.unshift(action.payload);
      
      // Keep only recent logs
      if (state.auditLogs.length > 5000) {
        state.auditLogs = state.auditLogs.slice(0, 5000);
      }
    },
    
    clearAuditLogs: (state) => {
      state.auditLogs = [];
    },
    
    // Performance Metrics
    setPerformanceMetrics: (state, action: PayloadAction<DMSPerformanceMetrics[]>) => {
      state.performanceMetrics = action.payload;
    },
    
    addPerformanceMetrics: (state, action: PayloadAction<DMSPerformanceMetrics>) => {
      state.performanceMetrics.push(action.payload);
    },
    
    // Health Checks
    setHealthChecks: (state, action: PayloadAction<DMSHealthCheck[]>) => {
      state.healthChecks = action.payload;
    },
    
    updateHealthCheck: (state, action: PayloadAction<DMSHealthCheck>) => {
      const existingIndex = state.healthChecks.findIndex(hc => hc.providerId === action.payload.providerId);
      if (existingIndex !== -1) {
        state.healthChecks[existingIndex] = action.payload;
      } else {
        state.healthChecks.push(action.payload);
      }
    },
    
    // Migrations
    setMigrations: (state, action: PayloadAction<DMSMigration[]>) => {
      state.migrations = action.payload;
    },
    
    addMigration: (state, action: PayloadAction<DMSMigration>) => {
      state.migrations.push(action.payload);
    },
    
    updateMigration: (state, action: PayloadAction<{ id: string; updates: Partial<DMSMigration> }>) => {
      const { id, updates } = action.payload;
      const migration = state.migrations.find(m => m.id === id);
      if (migration) {
        Object.assign(migration, updates);
      }
    },
    
    setActiveMigration: (state, action: PayloadAction<DMSMigration | null>) => {
      state.activeMigration = action.payload;
    },
    
    // UI State
    setSelectedProvider: (state, action: PayloadAction<string | null>) => {
      state.selectedProvider = action.payload;
    },
    
    setSyncInProgress: (state, action: PayloadAction<boolean>) => {
      state.syncInProgress = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    // Settings
    updateGlobalSyncSettings: (state, action: PayloadAction<Partial<DMSState['globalSyncSettings']>>) => {
      Object.assign(state.globalSyncSettings, action.payload);
    },
    
    // Bulk Operations
    initializeDMSData: (state, action: PayloadAction<{
      connectors: DMSConnector[];
      providers: DMSProvider[];
      status: DMSIntegrationStatus[];
    }>) => {
      const { connectors, providers, status } = action.payload;
      state.availableConnectors = connectors;
      state.installedProviders = providers;
      state.integrationStatus = status;
      state.activeProvider = providers.find(p => p.isActive) || null;
    },
    
    resetDMSState: () => initialState,
  },
});

export const {
  setAvailableConnectors,
  addConnector,
  setInstalledProviders,
  addProvider,
  updateProvider,
  removeProvider,
  setActiveProvider,
  addSyncLog,
  updateSyncLog,
  clearSyncHistory,
  addConflict,
  resolveConflict,
  clearResolvedConflicts,
  setIntegrationStatus,
  updateIntegrationStatus,
  setWebhooks,
  addWebhook,
  updateWebhook,
  removeWebhook,
  addAuditLog,
  clearAuditLogs,
  setPerformanceMetrics,
  addPerformanceMetrics,
  setHealthChecks,
  updateHealthCheck,
  setMigrations,
  addMigration,
  updateMigration,
  setActiveMigration,
  setSelectedProvider,
  setSyncInProgress,
  setLoading,
  setError,
  updateGlobalSyncSettings,
  initializeDMSData,
  resetDMSState,
} = dmsSlice.actions;

// Selectors
export const selectAvailableConnectors = (state: { dms: DMSState }) => state.dms.availableConnectors;
export const selectInstalledProviders = (state: { dms: DMSState }) => state.dms.installedProviders;
export const selectActiveProvider = (state: { dms: DMSState }) => state.dms.activeProvider;
export const selectSyncLogs = (state: { dms: DMSState }) => state.dms.syncLogs;
export const selectActiveSyncs = (state: { dms: DMSState }) => state.dms.activeSyncs;
export const selectConflicts = (state: { dms: DMSState }) => state.dms.conflicts;
export const selectUnresolvedConflicts = (state: { dms: DMSState }) => state.dms.unresolvedConflicts;
export const selectIntegrationStatus = (state: { dms: DMSState }) => state.dms.integrationStatus;
export const selectOverallHealth = (state: { dms: DMSState }) => state.dms.overallHealth;
export const selectWebhooks = (state: { dms: DMSState }) => state.dms.webhooks;
export const selectAuditLogs = (state: { dms: DMSState }) => state.dms.auditLogs;
export const selectPerformanceMetrics = (state: { dms: DMSState }) => state.dms.performanceMetrics;
export const selectHealthChecks = (state: { dms: DMSState }) => state.dms.healthChecks;
export const selectMigrations = (state: { dms: DMSState }) => state.dms.migrations;
export const selectActiveMigration = (state: { dms: DMSState }) => state.dms.activeMigration;
export const selectGlobalSyncSettings = (state: { dms: DMSState }) => state.dms.globalSyncSettings;
export const selectDMSLoading = (state: { dms: DMSState }) => state.dms.loading;
export const selectDMSError = (state: { dms: DMSState }) => state.dms.error;

export default dmsSlice.reducer;
