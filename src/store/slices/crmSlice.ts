import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  Customer, 
  Opportunity, 
  Campaign, 
  Task, 
  CustomerInteraction,
  CRMReport,
  OpportunityStage,
  LifecycleStage,
  CampaignStatus,
  TaskType
} from '../../types/crm';

interface CRMState {
  // Customers
  customers: Customer[];
  selectedCustomer: Customer | null;
  customerSearchResults: Customer[];
  customerFilters: CustomerFilters;
  
  // Opportunities
  opportunities: Opportunity[];
  selectedOpportunity: Opportunity | null;
  opportunityFilters: OpportunityFilters;
  
  // Campaigns
  campaigns: Campaign[];
  selectedCampaign: Campaign | null;
  campaignFilters: CampaignFilters;
  
  // Tasks
  tasks: Task[];
  myTasks: Task[];
  overdueTasks: Task[];
  taskFilters: TaskFilters;
  
  // Interactions
  interactions: CustomerInteraction[];
  recentInteractions: CustomerInteraction[];
  
  // Reports
  reports: CRMReport[];
  reportResults: any[];
  
  // Analytics
  analytics: CRMAnalytics;
  
  // UI State
  activeView: 'customers' | 'opportunities' | 'campaigns' | 'tasks' | 'reports' | 'analytics';
  loading: boolean;
  error: string | null;
  searchQuery: string;
  
  // Settings
  settings: CRMSettings;
}

interface CustomerFilters {
  lifecycleStage: LifecycleStage[];
  assignedTo: string[];
  source: string[];
  tags: string[];
  dateRange: {
    start: string;
    end: string;
  };
  scoreRange: {
    min: number;
    max: number;
  };
}

interface OpportunityFilters {
  stage: OpportunityStage[];
  assignedTo: string[];
  type: string[];
  probabilityRange: {
    min: number;
    max: number;
  };
  valueRange: {
    min: number;
    max: number;
  };
  expectedCloseDate: {
    start: string;
    end: string;
  };
}

interface CampaignFilters {
  status: CampaignStatus[];
  type: string[];
  channel: string[];
  dateRange: {
    start: string;
    end: string;
  };
}

interface TaskFilters {
  status: string[];
  priority: string[];
  type: TaskType[];
  assignedTo: string[];
  dueDate: {
    start: string;
    end: string;
  };
}

interface CRMAnalytics {
  customerMetrics: {
    totalCustomers: number;
    newCustomersThisMonth: number;
    customerGrowthRate: number;
    averageCustomerValue: number;
    customerRetentionRate: number;
    churnRate: number;
    averageLifecycleStage: string;
    topCustomerSources: Array<{ source: string; count: number; percentage: number }>;
  };
  opportunityMetrics: {
    totalOpportunities: number;
    totalValue: number;
    averageValue: number;
    winRate: number;
    averageSalesCycle: number;
    conversionRateByStage: Array<{ stage: string; rate: number }>;
    topPerformers: Array<{ name: string; value: number; count: number }>;
  };
  activityMetrics: {
    totalInteractions: number;
    interactionsByChannel: Array<{ channel: string; count: number }>;
    averageResponseTime: number;
    customerSatisfactionScore: number;
    taskCompletionRate: number;
    overdueTasksCount: number;
  };
  campaignMetrics: {
    activeCampaigns: number;
    totalReach: number;
    averageEngagementRate: number;
    totalROI: number;
    bestPerformingChannel: string;
    conversionsBySource: Array<{ source: string; conversions: number; rate: number }>;
  };
}

interface CRMSettings {
  defaultView: string;
  autoAssignLeads: boolean;
  leadScoringEnabled: boolean;
  duplicateDetection: boolean;
  activityReminders: boolean;
  emailIntegration: boolean;
  calendarIntegration: boolean;
  notificationSettings: {
    newLeads: boolean;
    taskReminders: boolean;
    opportunityUpdates: boolean;
    campaignResults: boolean;
  };
  dataRetention: {
    interactions: number; // days
    tasks: number; // days
    reports: number; // days
  };
}

const initialState: CRMState = {
  customers: [],
  selectedCustomer: null,
  customerSearchResults: [],
  customerFilters: {
    lifecycleStage: [],
    assignedTo: [],
    source: [],
    tags: [],
    dateRange: { start: '', end: '' },
    scoreRange: { min: 0, max: 100 },
  },
  opportunities: [],
  selectedOpportunity: null,
  opportunityFilters: {
    stage: [],
    assignedTo: [],
    type: [],
    probabilityRange: { min: 0, max: 100 },
    valueRange: { min: 0, max: 1000000 },
    expectedCloseDate: { start: '', end: '' },
  },
  campaigns: [],
  selectedCampaign: null,
  campaignFilters: {
    status: [],
    type: [],
    channel: [],
    dateRange: { start: '', end: '' },
  },
  tasks: [],
  myTasks: [],
  overdueTasks: [],
  taskFilters: {
    status: [],
    priority: [],
    type: [],
    assignedTo: [],
    dueDate: { start: '', end: '' },
  },
  interactions: [],
  recentInteractions: [],
  reports: [],
  reportResults: [],
  analytics: {
    customerMetrics: {
      totalCustomers: 0,
      newCustomersThisMonth: 0,
      customerGrowthRate: 0,
      averageCustomerValue: 0,
      customerRetentionRate: 0,
      churnRate: 0,
      averageLifecycleStage: 'prospect',
      topCustomerSources: [],
    },
    opportunityMetrics: {
      totalOpportunities: 0,
      totalValue: 0,
      averageValue: 0,
      winRate: 0,
      averageSalesCycle: 0,
      conversionRateByStage: [],
      topPerformers: [],
    },
    activityMetrics: {
      totalInteractions: 0,
      interactionsByChannel: [],
      averageResponseTime: 0,
      customerSatisfactionScore: 0,
      taskCompletionRate: 0,
      overdueTasksCount: 0,
    },
    campaignMetrics: {
      activeCampaigns: 0,
      totalReach: 0,
      averageEngagementRate: 0,
      totalROI: 0,
      bestPerformingChannel: '',
      conversionsBySource: [],
    },
  },
  activeView: 'customers',
  loading: false,
  error: null,
  searchQuery: '',
  settings: {
    defaultView: 'customers',
    autoAssignLeads: true,
    leadScoringEnabled: true,
    duplicateDetection: true,
    activityReminders: true,
    emailIntegration: false,
    calendarIntegration: false,
    notificationSettings: {
      newLeads: true,
      taskReminders: true,
      opportunityUpdates: true,
      campaignResults: false,
    },
    dataRetention: {
      interactions: 365,
      tasks: 90,
      reports: 30,
    },
  },
};

const crmSlice = createSlice({
  name: 'crm',
  initialState,
  reducers: {
    // Customers
    setCustomers: (state, action: PayloadAction<Customer[]>) => {
      state.customers = action.payload;
    },
    
    addCustomer: (state, action: PayloadAction<Customer>) => {
      state.customers.unshift(action.payload);
    },
    
    updateCustomer: (state, action: PayloadAction<{ id: string; updates: Partial<Customer> }>) => {
      const { id, updates } = action.payload;
      const customer = state.customers.find(c => c.id === id);
      if (customer) {
        Object.assign(customer, updates);
        customer.updatedAt = new Date().toISOString();
      }
    },
    
    deleteCustomer: (state, action: PayloadAction<string>) => {
      state.customers = state.customers.filter(c => c.id !== action.payload);
      if (state.selectedCustomer?.id === action.payload) {
        state.selectedCustomer = null;
      }
    },
    
    setSelectedCustomer: (state, action: PayloadAction<Customer | null>) => {
      state.selectedCustomer = action.payload;
    },
    
    setCustomerSearchResults: (state, action: PayloadAction<Customer[]>) => {
      state.customerSearchResults = action.payload;
    },
    
    updateCustomerFilters: (state, action: PayloadAction<Partial<CustomerFilters>>) => {
      Object.assign(state.customerFilters, action.payload);
    },
    
    // Opportunities
    setOpportunities: (state, action: PayloadAction<Opportunity[]>) => {
      state.opportunities = action.payload;
    },
    
    addOpportunity: (state, action: PayloadAction<Opportunity>) => {
      state.opportunities.unshift(action.payload);
    },
    
    updateOpportunity: (state, action: PayloadAction<{ id: string; updates: Partial<Opportunity> }>) => {
      const { id, updates } = action.payload;
      const opportunity = state.opportunities.find(o => o.id === id);
      if (opportunity) {
        Object.assign(opportunity, updates);
        opportunity.updatedAt = new Date().toISOString();
      }
    },
    
    deleteOpportunity: (state, action: PayloadAction<string>) => {
      state.opportunities = state.opportunities.filter(o => o.id !== action.payload);
      if (state.selectedOpportunity?.id === action.payload) {
        state.selectedOpportunity = null;
      }
    },
    
    setSelectedOpportunity: (state, action: PayloadAction<Opportunity | null>) => {
      state.selectedOpportunity = action.payload;
    },
    
    updateOpportunityFilters: (state, action: PayloadAction<Partial<OpportunityFilters>>) => {
      Object.assign(state.opportunityFilters, action.payload);
    },
    
    // Campaigns
    setCampaigns: (state, action: PayloadAction<Campaign[]>) => {
      state.campaigns = action.payload;
    },
    
    addCampaign: (state, action: PayloadAction<Campaign>) => {
      state.campaigns.unshift(action.payload);
    },
    
    updateCampaign: (state, action: PayloadAction<{ id: string; updates: Partial<Campaign> }>) => {
      const { id, updates } = action.payload;
      const campaign = state.campaigns.find(c => c.id === id);
      if (campaign) {
        Object.assign(campaign, updates);
        campaign.updatedAt = new Date().toISOString();
      }
    },
    
    deleteCampaign: (state, action: PayloadAction<string>) => {
      state.campaigns = state.campaigns.filter(c => c.id !== action.payload);
      if (state.selectedCampaign?.id === action.payload) {
        state.selectedCampaign = null;
      }
    },
    
    setSelectedCampaign: (state, action: PayloadAction<Campaign | null>) => {
      state.selectedCampaign = action.payload;
    },
    
    updateCampaignFilters: (state, action: PayloadAction<Partial<CampaignFilters>>) => {
      Object.assign(state.campaignFilters, action.payload);
    },
    
    // Tasks
    setTasks: (state, action: PayloadAction<Task[]>) => {
      state.tasks = action.payload;
      // Update derived task lists
      state.myTasks = action.payload.filter(task => 
        task.assignedTo === 'current-user' && task.status !== 'completed'
      );
      state.overdueTasks = action.payload.filter(task => 
        new Date(task.dueDate) < new Date() && task.status !== 'completed'
      );
    },
    
    addTask: (state, action: PayloadAction<Task>) => {
      state.tasks.unshift(action.payload);
      if (action.payload.assignedTo === 'current-user' && action.payload.status !== 'completed') {
        state.myTasks.unshift(action.payload);
      }
      if (new Date(action.payload.dueDate) < new Date() && action.payload.status !== 'completed') {
        state.overdueTasks.unshift(action.payload);
      }
    },
    
    updateTask: (state, action: PayloadAction<{ id: string; updates: Partial<Task> }>) => {
      const { id, updates } = action.payload;
      const task = state.tasks.find(t => t.id === id);
      if (task) {
        Object.assign(task, updates);
        task.updatedAt = new Date().toISOString();
        
        // Update derived lists
        state.myTasks = state.tasks.filter(t => 
          t.assignedTo === 'current-user' && t.status !== 'completed'
        );
        state.overdueTasks = state.tasks.filter(t => 
          new Date(t.dueDate) < new Date() && t.status !== 'completed'
        );
      }
    },
    
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
      state.myTasks = state.myTasks.filter(t => t.id !== action.payload);
      state.overdueTasks = state.overdueTasks.filter(t => t.id !== action.payload);
    },
    
    updateTaskFilters: (state, action: PayloadAction<Partial<TaskFilters>>) => {
      Object.assign(state.taskFilters, action.payload);
    },
    
    // Interactions
    setInteractions: (state, action: PayloadAction<CustomerInteraction[]>) => {
      state.interactions = action.payload;
      state.recentInteractions = action.payload
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 10);
    },
    
    addInteraction: (state, action: PayloadAction<CustomerInteraction>) => {
      state.interactions.unshift(action.payload);
      state.recentInteractions = [action.payload, ...state.recentInteractions.slice(0, 9)];
    },
    
    updateInteraction: (state, action: PayloadAction<{ id: string; updates: Partial<CustomerInteraction> }>) => {
      const { id, updates } = action.payload;
      const interaction = state.interactions.find(i => i.id === id);
      if (interaction) {
        Object.assign(interaction, updates);
      }
    },
    
    // Reports
    setReports: (state, action: PayloadAction<CRMReport[]>) => {
      state.reports = action.payload;
    },
    
    addReport: (state, action: PayloadAction<CRMReport>) => {
      state.reports.unshift(action.payload);
    },
    
    setReportResults: (state, action: PayloadAction<any[]>) => {
      state.reportResults = action.payload;
    },
    
    // Analytics
    setAnalytics: (state, action: PayloadAction<CRMAnalytics>) => {
      state.analytics = action.payload;
    },
    
    updateAnalytics: (state, action: PayloadAction<Partial<CRMAnalytics>>) => {
      Object.assign(state.analytics, action.payload);
    },
    
    // UI State
    setActiveView: (state, action: PayloadAction<CRMState['activeView']>) => {
      state.activeView = action.payload;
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
    
    // Settings
    updateSettings: (state, action: PayloadAction<Partial<CRMSettings>>) => {
      Object.assign(state.settings, action.payload);
    },
    
    // Bulk Operations
    bulkUpdateCustomers: (state, action: PayloadAction<{ ids: string[]; updates: Partial<Customer> }>) => {
      const { ids, updates } = action.payload;
      state.customers.forEach(customer => {
        if (ids.includes(customer.id)) {
          Object.assign(customer, updates);
          customer.updatedAt = new Date().toISOString();
        }
      });
    },
    
    bulkDeleteCustomers: (state, action: PayloadAction<string[]>) => {
      state.customers = state.customers.filter(c => !action.payload.includes(c.id));
      if (state.selectedCustomer && action.payload.includes(state.selectedCustomer.id)) {
        state.selectedCustomer = null;
      }
    },
    
    // Reset
    resetCRMState: () => initialState,
  },
});

export const {
  setCustomers,
  addCustomer,
  updateCustomer,
  deleteCustomer,
  setSelectedCustomer,
  setCustomerSearchResults,
  updateCustomerFilters,
  setOpportunities,
  addOpportunity,
  updateOpportunity,
  deleteOpportunity,
  setSelectedOpportunity,
  updateOpportunityFilters,
  setCampaigns,
  addCampaign,
  updateCampaign,
  deleteCampaign,
  setSelectedCampaign,
  updateCampaignFilters,
  setTasks,
  addTask,
  updateTask,
  deleteTask,
  updateTaskFilters,
  setInteractions,
  addInteraction,
  updateInteraction,
  setReports,
  addReport,
  setReportResults,
  setAnalytics,
  updateAnalytics,
  setActiveView,
  setLoading,
  setError,
  setSearchQuery,
  updateSettings,
  bulkUpdateCustomers,
  bulkDeleteCustomers,
  resetCRMState,
} = crmSlice.actions;

// Selectors
export const selectCustomers = (state: { crm: CRMState }) => state.crm.customers;
export const selectSelectedCustomer = (state: { crm: CRMState }) => state.crm.selectedCustomer;
export const selectCustomerSearchResults = (state: { crm: CRMState }) => state.crm.customerSearchResults;
export const selectOpportunities = (state: { crm: CRMState }) => state.crm.opportunities;
export const selectSelectedOpportunity = (state: { crm: CRMState }) => state.crm.selectedOpportunity;
export const selectCampaigns = (state: { crm: CRMState }) => state.crm.campaigns;
export const selectTasks = (state: { crm: CRMState }) => state.crm.tasks;
export const selectMyTasks = (state: { crm: CRMState }) => state.crm.myTasks;
export const selectOverdueTasks = (state: { crm: CRMState }) => state.crm.overdueTasks;
export const selectInteractions = (state: { crm: CRMState }) => state.crm.interactions;
export const selectRecentInteractions = (state: { crm: CRMState }) => state.crm.recentInteractions;
export const selectAnalytics = (state: { crm: CRMState }) => state.crm.analytics;
export const selectActiveView = (state: { crm: CRMState }) => state.crm.activeView;
export const selectCRMLoading = (state: { crm: CRMState }) => state.crm.loading;
export const selectCRMError = (state: { crm: CRMState }) => state.crm.error;
export const selectSearchQuery = (state: { crm: CRMState }) => state.crm.searchQuery;
export const selectCRMSettings = (state: { crm: CRMState }) => state.crm.settings;

export default crmSlice.reducer;
