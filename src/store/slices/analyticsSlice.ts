import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  AnalyticsDashboard, 
  AnalyticsWidget, 
  AnalyticsReport, 
  AnalyticsMetric,
  AnalyticsInsight,
  AnalyticsExport,
  DataSource,
  DashboardCategory,
  ReportStatus,
  ExportStatus
} from '../../types/analytics';

interface AnalyticsState {
  // Dashboards
  dashboards: AnalyticsDashboard[];
  selectedDashboard: AnalyticsDashboard | null;
  dashboardFilters: DashboardFilters;
  
  // Widgets
  widgets: AnalyticsWidget[];
  selectedWidget: AnalyticsWidget | null;
  
  // Reports
  reports: AnalyticsReport[];
  selectedReport: AnalyticsReport | null;
  reportFilters: ReportFilters;
  
  // Metrics
  metrics: AnalyticsMetric[];
  selectedMetric: AnalyticsMetric | null;
  
  // Insights
  insights: AnalyticsInsight[];
  unreadInsights: AnalyticsInsight[];
  
  // Data Sources
  dataSources: DataSource[];
  selectedDataSource: DataSource | null;
  
  // Exports
  exports: AnalyticsExport[];
  activeExports: AnalyticsExport[];
  
  // Real-time Data
  realtimeData: Record<string, any>;
  
  // UI State
  activeView: 'dashboards' | 'reports' | 'metrics' | 'insights' | 'data_sources';
  editMode: boolean;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  
  // Configuration
  configuration: AnalyticsConfiguration;
  
  // Performance
  queryCache: Record<string, CachedQuery>;
  performanceMetrics: PerformanceMetrics;
}

interface DashboardFilters {
  category: DashboardCategory[];
  createdBy: string[];
  tags: string[];
  dateRange: {
    start: string;
    end: string;
  };
}

interface ReportFilters {
  status: ReportStatus[];
  category: string[];
  type: string[];
  createdBy: string[];
  dateRange: {
    start: string;
    end: string;
  };
}

interface AnalyticsConfiguration {
  autoRefresh: boolean;
  refreshInterval: number; // minutes
  defaultTimeRange: string;
  timezone: string;
  currency: string;
  numberFormat: {
    decimals: number;
    thousandsSeparator: string;
    decimalSeparator: string;
  };
  chartTheme: 'light' | 'dark' | 'auto';
  enableNotifications: boolean;
  enableExports: boolean;
  maxExportSize: number; // MB
}

interface CachedQuery {
  query: string;
  data: any;
  timestamp: string;
  ttl: number;
}

interface PerformanceMetrics {
  totalQueries: number;
  averageQueryTime: number;
  cacheHitRate: number;
  errorRate: number;
  activeConnections: number;
  memoryUsage: number;
}

const initialState: AnalyticsState = {
  dashboards: [],
  selectedDashboard: null,
  dashboardFilters: {
    category: [],
    createdBy: [],
    tags: [],
    dateRange: { start: '', end: '' },
  },
  widgets: [],
  selectedWidget: null,
  reports: [],
  selectedReport: null,
  reportFilters: {
    status: [],
    category: [],
    type: [],
    createdBy: [],
    dateRange: { start: '', end: '' },
  },
  metrics: [],
  selectedMetric: null,
  insights: [],
  unreadInsights: [],
  dataSources: [],
  selectedDataSource: null,
  exports: [],
  activeExports: [],
  realtimeData: {},
  activeView: 'dashboards',
  editMode: false,
  loading: false,
  error: null,
  searchQuery: '',
  configuration: {
    autoRefresh: true,
    refreshInterval: 5,
    defaultTimeRange: '30d',
    timezone: 'UTC',
    currency: 'USD',
    numberFormat: {
      decimals: 2,
      thousandsSeparator: ',',
      decimalSeparator: '.',
    },
    chartTheme: 'light',
    enableNotifications: true,
    enableExports: true,
    maxExportSize: 100,
  },
  queryCache: {},
  performanceMetrics: {
    totalQueries: 0,
    averageQueryTime: 0,
    cacheHitRate: 0,
    errorRate: 0,
    activeConnections: 0,
    memoryUsage: 0,
  },
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    // Dashboards
    setDashboards: (state, action: PayloadAction<AnalyticsDashboard[]>) => {
      state.dashboards = action.payload;
    },
    
    addDashboard: (state, action: PayloadAction<AnalyticsDashboard>) => {
      state.dashboards.unshift(action.payload);
    },
    
    updateDashboard: (state, action: PayloadAction<{ id: string; updates: Partial<AnalyticsDashboard> }>) => {
      const { id, updates } = action.payload;
      const dashboard = state.dashboards.find(d => d.id === id);
      if (dashboard) {
        Object.assign(dashboard, updates);
        dashboard.updatedAt = new Date().toISOString();
      }
    },
    
    deleteDashboard: (state, action: PayloadAction<string>) => {
      state.dashboards = state.dashboards.filter(d => d.id !== action.payload);
      if (state.selectedDashboard?.id === action.payload) {
        state.selectedDashboard = null;
      }
    },
    
    setSelectedDashboard: (state, action: PayloadAction<AnalyticsDashboard | null>) => {
      state.selectedDashboard = action.payload;
      if (action.payload) {
        action.payload.lastViewed = new Date().toISOString();
        action.payload.viewCount += 1;
      }
    },
    
    updateDashboardFilters: (state, action: PayloadAction<Partial<DashboardFilters>>) => {
      Object.assign(state.dashboardFilters, action.payload);
    },
    
    // Widgets
    setWidgets: (state, action: PayloadAction<AnalyticsWidget[]>) => {
      state.widgets = action.payload;
    },
    
    addWidget: (state, action: PayloadAction<AnalyticsWidget>) => {
      state.widgets.push(action.payload);
    },
    
    updateWidget: (state, action: PayloadAction<{ id: string; updates: Partial<AnalyticsWidget> }>) => {
      const { id, updates } = action.payload;
      const widget = state.widgets.find(w => w.id === id);
      if (widget) {
        Object.assign(widget, updates);
        widget.lastRefresh = new Date().toISOString();
      }
    },
    
    deleteWidget: (state, action: PayloadAction<string>) => {
      state.widgets = state.widgets.filter(w => w.id !== action.payload);
      if (state.selectedWidget?.id === action.payload) {
        state.selectedWidget = null;
      }
    },
    
    setSelectedWidget: (state, action: PayloadAction<AnalyticsWidget | null>) => {
      state.selectedWidget = action.payload;
    },
    
    refreshWidget: (state, action: PayloadAction<string>) => {
      const widget = state.widgets.find(w => w.id === action.payload);
      if (widget) {
        widget.lastRefresh = new Date().toISOString();
      }
    },
    
    // Reports
    setReports: (state, action: PayloadAction<AnalyticsReport[]>) => {
      state.reports = action.payload;
    },
    
    addReport: (state, action: PayloadAction<AnalyticsReport>) => {
      state.reports.unshift(action.payload);
    },
    
    updateReport: (state, action: PayloadAction<{ id: string; updates: Partial<AnalyticsReport> }>) => {
      const { id, updates } = action.payload;
      const report = state.reports.find(r => r.id === id);
      if (report) {
        Object.assign(report, updates);
        report.updatedAt = new Date().toISOString();
      }
    },
    
    deleteReport: (state, action: PayloadAction<string>) => {
      state.reports = state.reports.filter(r => r.id !== action.payload);
      if (state.selectedReport?.id === action.payload) {
        state.selectedReport = null;
      }
    },
    
    setSelectedReport: (state, action: PayloadAction<AnalyticsReport | null>) => {
      state.selectedReport = action.payload;
    },
    
    updateReportFilters: (state, action: PayloadAction<Partial<ReportFilters>>) => {
      Object.assign(state.reportFilters, action.payload);
    },
    
    // Metrics
    setMetrics: (state, action: PayloadAction<AnalyticsMetric[]>) => {
      state.metrics = action.payload;
    },
    
    addMetric: (state, action: PayloadAction<AnalyticsMetric>) => {
      state.metrics.push(action.payload);
    },
    
    updateMetric: (state, action: PayloadAction<{ id: string; updates: Partial<AnalyticsMetric> }>) => {
      const { id, updates } = action.payload;
      const metric = state.metrics.find(m => m.id === id);
      if (metric) {
        Object.assign(metric, updates);
        metric.updatedAt = new Date().toISOString();
      }
    },
    
    deleteMetric: (state, action: PayloadAction<string>) => {
      state.metrics = state.metrics.filter(m => m.id !== action.payload);
      if (state.selectedMetric?.id === action.payload) {
        state.selectedMetric = null;
      }
    },
    
    setSelectedMetric: (state, action: PayloadAction<AnalyticsMetric | null>) => {
      state.selectedMetric = action.payload;
    },
    
    // Insights
    setInsights: (state, action: PayloadAction<AnalyticsInsight[]>) => {
      state.insights = action.payload;
      state.unreadInsights = action.payload.filter(insight => !insight.isRead);
    },
    
    addInsight: (state, action: PayloadAction<AnalyticsInsight>) => {
      state.insights.unshift(action.payload);
      if (!action.payload.isRead) {
        state.unreadInsights.unshift(action.payload);
      }
    },
    
    markInsightAsRead: (state, action: PayloadAction<string>) => {
      const insight = state.insights.find(i => i.id === action.payload);
      if (insight) {
        insight.isRead = true;
      }
      state.unreadInsights = state.unreadInsights.filter(i => i.id !== action.payload);
    },
    
    archiveInsight: (state, action: PayloadAction<string>) => {
      const insight = state.insights.find(i => i.id === action.payload);
      if (insight) {
        insight.isArchived = true;
      }
    },
    
    // Data Sources
    setDataSources: (state, action: PayloadAction<DataSource[]>) => {
      state.dataSources = action.payload;
    },
    
    addDataSource: (state, action: PayloadAction<DataSource>) => {
      state.dataSources.push(action.payload);
    },
    
    updateDataSource: (state, action: PayloadAction<{ id: string; updates: Partial<DataSource> }>) => {
      const { id, updates } = action.payload;
      const dataSource = state.dataSources.find(ds => ds.id === id);
      if (dataSource) {
        Object.assign(dataSource, updates);
      }
    },
    
    deleteDataSource: (state, action: PayloadAction<string>) => {
      state.dataSources = state.dataSources.filter(ds => ds.id !== action.payload);
      if (state.selectedDataSource?.id === action.payload) {
        state.selectedDataSource = null;
      }
    },
    
    setSelectedDataSource: (state, action: PayloadAction<DataSource | null>) => {
      state.selectedDataSource = action.payload;
    },
    
    // Exports
    setExports: (state, action: PayloadAction<AnalyticsExport[]>) => {
      state.exports = action.payload;
      state.activeExports = action.payload.filter(exp => 
        exp.status === 'queued' || exp.status === 'processing'
      );
    },
    
    addExport: (state, action: PayloadAction<AnalyticsExport>) => {
      state.exports.unshift(action.payload);
      if (action.payload.status === 'queued' || action.payload.status === 'processing') {
        state.activeExports.unshift(action.payload);
      }
    },
    
    updateExport: (state, action: PayloadAction<{ id: string; updates: Partial<AnalyticsExport> }>) => {
      const { id, updates } = action.payload;
      const exportItem = state.exports.find(exp => exp.id === id);
      if (exportItem) {
        Object.assign(exportItem, updates);
        
        // Update active exports
        if (updates.status && (updates.status === 'completed' || updates.status === 'failed' || updates.status === 'cancelled')) {
          state.activeExports = state.activeExports.filter(exp => exp.id !== id);
        }
      }
    },
    
    // Real-time Data
    updateRealtimeData: (state, action: PayloadAction<{ key: string; data: any }>) => {
      const { key, data } = action.payload;
      state.realtimeData[key] = data;
    },
    
    clearRealtimeData: (state, action: PayloadAction<string>) => {
      delete state.realtimeData[action.payload];
    },
    
    // UI State
    setActiveView: (state, action: PayloadAction<AnalyticsState['activeView']>) => {
      state.activeView = action.payload;
    },
    
    setEditMode: (state, action: PayloadAction<boolean>) => {
      state.editMode = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    
    // Configuration
    updateConfiguration: (state, action: PayloadAction<Partial<AnalyticsConfiguration>>) => {
      Object.assign(state.configuration, action.payload);
    },
    
    // Cache Management
    setCachedQuery: (state, action: PayloadAction<{ key: string; query: CachedQuery }>) => {
      const { key, query } = action.payload;
      state.queryCache[key] = query;
    },
    
    clearCache: (state) => {
      state.queryCache = {};
    },
    
    removeCachedQuery: (state, action: PayloadAction<string>) => {
      delete state.queryCache[action.payload];
    },
    
    // Performance Metrics
    updatePerformanceMetrics: (state, action: PayloadAction<Partial<PerformanceMetrics>>) => {
      Object.assign(state.performanceMetrics, action.payload);
    },
    
    incrementQueryCount: (state) => {
      state.performanceMetrics.totalQueries += 1;
    },
    
    updateQueryTime: (state, action: PayloadAction<number>) => {
      const currentAvg = state.performanceMetrics.averageQueryTime;
      const totalQueries = state.performanceMetrics.totalQueries;
      state.performanceMetrics.averageQueryTime = 
        (currentAvg * (totalQueries - 1) + action.payload) / totalQueries;
    },
    
    // Bulk Operations
    bulkUpdateDashboards: (state, action: PayloadAction<{ ids: string[]; updates: Partial<AnalyticsDashboard> }>) => {
      const { ids, updates } = action.payload;
      state.dashboards.forEach(dashboard => {
        if (ids.includes(dashboard.id)) {
          Object.assign(dashboard, updates);
          dashboard.updatedAt = new Date().toISOString();
        }
      });
    },
    
    bulkDeleteDashboards: (state, action: PayloadAction<string[]>) => {
      state.dashboards = state.dashboards.filter(d => !action.payload.includes(d.id));
      if (state.selectedDashboard && action.payload.includes(state.selectedDashboard.id)) {
        state.selectedDashboard = null;
      }
    },
    
    // Reset
    resetAnalyticsState: () => initialState,
  },
});

export const {
  setDashboards,
  addDashboard,
  updateDashboard,
  deleteDashboard,
  setSelectedDashboard,
  updateDashboardFilters,
  setWidgets,
  addWidget,
  updateWidget,
  deleteWidget,
  setSelectedWidget,
  refreshWidget,
  setReports,
  addReport,
  updateReport,
  deleteReport,
  setSelectedReport,
  updateReportFilters,
  setMetrics,
  addMetric,
  updateMetric,
  deleteMetric,
  setSelectedMetric,
  setInsights,
  addInsight,
  markInsightAsRead,
  archiveInsight,
  setDataSources,
  addDataSource,
  updateDataSource,
  deleteDataSource,
  setSelectedDataSource,
  setExports,
  addExport,
  updateExport,
  updateRealtimeData,
  clearRealtimeData,
  setActiveView,
  setEditMode,
  setLoading,
  setError,
  setSearchQuery,
  updateConfiguration,
  setCachedQuery,
  clearCache,
  removeCachedQuery,
  updatePerformanceMetrics,
  incrementQueryCount,
  updateQueryTime,
  bulkUpdateDashboards,
  bulkDeleteDashboards,
  resetAnalyticsState,
} = analyticsSlice.actions;

// Selectors
export const selectDashboards = (state: { analytics: AnalyticsState }) => state.analytics.dashboards;
export const selectSelectedDashboard = (state: { analytics: AnalyticsState }) => state.analytics.selectedDashboard;
export const selectWidgets = (state: { analytics: AnalyticsState }) => state.analytics.widgets;
export const selectReports = (state: { analytics: AnalyticsState }) => state.analytics.reports;
export const selectMetrics = (state: { analytics: AnalyticsState }) => state.analytics.metrics;
export const selectInsights = (state: { analytics: AnalyticsState }) => state.analytics.insights;
export const selectUnreadInsights = (state: { analytics: AnalyticsState }) => state.analytics.unreadInsights;
export const selectDataSources = (state: { analytics: AnalyticsState }) => state.analytics.dataSources;
export const selectExports = (state: { analytics: AnalyticsState }) => state.analytics.exports;
export const selectActiveExports = (state: { analytics: AnalyticsState }) => state.analytics.activeExports;
export const selectRealtimeData = (state: { analytics: AnalyticsState }) => state.analytics.realtimeData;
export const selectActiveView = (state: { analytics: AnalyticsState }) => state.analytics.activeView;
export const selectEditMode = (state: { analytics: AnalyticsState }) => state.analytics.editMode;
export const selectAnalyticsLoading = (state: { analytics: AnalyticsState }) => state.analytics.loading;
export const selectAnalyticsError = (state: { analytics: AnalyticsState }) => state.analytics.error;
export const selectConfiguration = (state: { analytics: AnalyticsState }) => state.analytics.configuration;
export const selectPerformanceMetrics = (state: { analytics: AnalyticsState }) => state.analytics.performanceMetrics;

export default analyticsSlice.reducer;
