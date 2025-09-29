import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  ServiceAppointment, 
  ServiceAdvisor, 
  ServiceTechnician, 
  ServiceBay, 
  WorkOrder, 
  ServicePackage,
  ServiceMetrics,
  ServiceAlert,
  ServiceReport,
  AppointmentStatus,
  ServiceType,
  ServicePriority
} from '../../types/service';

interface ServiceState {
  // Appointments
  appointments: ServiceAppointment[];
  selectedAppointment: ServiceAppointment | null;
  appointmentFilters: AppointmentFilters;
  
  // Staff
  advisors: ServiceAdvisor[];
  technicians: ServiceTechnician[];
  selectedAdvisor: ServiceAdvisor | null;
  selectedTechnician: ServiceTechnician | null;
  
  // Facilities
  serviceBays: ServiceBay[];
  selectedBay: ServiceBay | null;
  
  // Work Orders
  workOrders: WorkOrder[];
  selectedWorkOrder: WorkOrder | null;
  
  // Service Packages
  servicePackages: ServicePackage[];
  
  // Metrics and Analytics
  metrics: ServiceMetrics | null;
  
  // Alerts and Notifications
  alerts: ServiceAlert[];
  unreadAlerts: ServiceAlert[];
  
  // Reports
  reports: ServiceReport[];
  reportResults: any[];
  
  // Calendar and Scheduling
  calendarView: 'day' | 'week' | 'month';
  selectedDate: string;
  availableSlots: TimeSlot[];
  
  // UI State
  activeView: 'appointments' | 'schedule' | 'work_orders' | 'staff' | 'bays' | 'reports' | 'analytics';
  loading: boolean;
  error: string | null;
  searchQuery: string;
  
  // Settings
  settings: ServiceSettings;
}

interface AppointmentFilters {
  status: AppointmentStatus[];
  type: ServiceType[];
  priority: ServicePriority[];
  advisor: string[];
  technician: string[];
  bay: string[];
  dateRange: {
    start: string;
    end: string;
  };
}

interface TimeSlot {
  startTime: string;
  endTime: string;
  bayId: string;
  isAvailable: boolean;
  appointmentId?: string;
}

interface ServiceSettings {
  defaultAppointmentDuration: number; // minutes
  bufferTime: number; // minutes between appointments
  workingHours: {
    start: string;
    end: string;
  };
  workingDays: string[];
  autoAssignTechnicians: boolean;
  sendReminders: boolean;
  reminderTiming: number[]; // hours before appointment
  qualityCheckRequired: boolean;
  customerApprovalRequired: boolean;
  photoDocumentation: boolean;
  estimateApprovalThreshold: number;
  notifications: {
    appointmentUpdates: boolean;
    workOrderChanges: boolean;
    partsAvailability: boolean;
    qualityIssues: boolean;
    customerFeedback: boolean;
  };
  integrations: {
    dmsSync: boolean;
    inventorySync: boolean;
    accountingSync: boolean;
    crmSync: boolean;
  };
}

const initialState: ServiceState = {
  appointments: [],
  selectedAppointment: null,
  appointmentFilters: {
    status: [],
    type: [],
    priority: [],
    advisor: [],
    technician: [],
    bay: [],
    dateRange: { start: '', end: '' },
  },
  advisors: [],
  technicians: [],
  selectedAdvisor: null,
  selectedTechnician: null,
  serviceBays: [],
  selectedBay: null,
  workOrders: [],
  selectedWorkOrder: null,
  servicePackages: [],
  metrics: null,
  alerts: [],
  unreadAlerts: [],
  reports: [],
  reportResults: [],
  calendarView: 'day',
  selectedDate: new Date().toISOString().split('T')[0],
  availableSlots: [],
  activeView: 'appointments',
  loading: false,
  error: null,
  searchQuery: '',
  settings: {
    defaultAppointmentDuration: 120,
    bufferTime: 15,
    workingHours: {
      start: '07:00',
      end: '18:00',
    },
    workingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
    autoAssignTechnicians: true,
    sendReminders: true,
    reminderTiming: [24, 2],
    qualityCheckRequired: true,
    customerApprovalRequired: true,
    photoDocumentation: true,
    estimateApprovalThreshold: 500,
    notifications: {
      appointmentUpdates: true,
      workOrderChanges: true,
      partsAvailability: true,
      qualityIssues: true,
      customerFeedback: true,
    },
    integrations: {
      dmsSync: true,
      inventorySync: true,
      accountingSync: true,
      crmSync: true,
    },
  },
};

const serviceSlice = createSlice({
  name: 'service',
  initialState,
  reducers: {
    // Appointments
    setAppointments: (state, action: PayloadAction<ServiceAppointment[]>) => {
      state.appointments = action.payload;
    },
    
    addAppointment: (state, action: PayloadAction<ServiceAppointment>) => {
      state.appointments.unshift(action.payload);
    },
    
    updateAppointment: (state, action: PayloadAction<{ id: string; updates: Partial<ServiceAppointment> }>) => {
      const { id, updates } = action.payload;
      const appointment = state.appointments.find(a => a.id === id);
      if (appointment) {
        Object.assign(appointment, updates);
        appointment.updatedAt = new Date().toISOString();
      }
    },
    
    deleteAppointment: (state, action: PayloadAction<string>) => {
      state.appointments = state.appointments.filter(a => a.id !== action.payload);
      if (state.selectedAppointment?.id === action.payload) {
        state.selectedAppointment = null;
      }
    },
    
    setSelectedAppointment: (state, action: PayloadAction<ServiceAppointment | null>) => {
      state.selectedAppointment = action.payload;
    },
    
    updateAppointmentFilters: (state, action: PayloadAction<Partial<AppointmentFilters>>) => {
      Object.assign(state.appointmentFilters, action.payload);
    },
    
    // Staff
    setAdvisors: (state, action: PayloadAction<ServiceAdvisor[]>) => {
      state.advisors = action.payload;
    },
    
    addAdvisor: (state, action: PayloadAction<ServiceAdvisor>) => {
      state.advisors.push(action.payload);
    },
    
    updateAdvisor: (state, action: PayloadAction<{ id: string; updates: Partial<ServiceAdvisor> }>) => {
      const { id, updates } = action.payload;
      const advisor = state.advisors.find(a => a.id === id);
      if (advisor) {
        Object.assign(advisor, updates);
      }
    },
    
    setTechnicians: (state, action: PayloadAction<ServiceTechnician[]>) => {
      state.technicians = action.payload;
    },
    
    addTechnician: (state, action: PayloadAction<ServiceTechnician>) => {
      state.technicians.push(action.payload);
    },
    
    updateTechnician: (state, action: PayloadAction<{ id: string; updates: Partial<ServiceTechnician> }>) => {
      const { id, updates } = action.payload;
      const technician = state.technicians.find(t => t.id === id);
      if (technician) {
        Object.assign(technician, updates);
      }
    },
    
    setSelectedAdvisor: (state, action: PayloadAction<ServiceAdvisor | null>) => {
      state.selectedAdvisor = action.payload;
    },
    
    setSelectedTechnician: (state, action: PayloadAction<ServiceTechnician | null>) => {
      state.selectedTechnician = action.payload;
    },
    
    // Service Bays
    setServiceBays: (state, action: PayloadAction<ServiceBay[]>) => {
      state.serviceBays = action.payload;
    },
    
    updateServiceBay: (state, action: PayloadAction<{ id: string; updates: Partial<ServiceBay> }>) => {
      const { id, updates } = action.payload;
      const bay = state.serviceBays.find(b => b.id === id);
      if (bay) {
        Object.assign(bay, updates);
      }
    },
    
    setSelectedBay: (state, action: PayloadAction<ServiceBay | null>) => {
      state.selectedBay = action.payload;
    },
    
    // Work Orders
    setWorkOrders: (state, action: PayloadAction<WorkOrder[]>) => {
      state.workOrders = action.payload;
    },
    
    addWorkOrder: (state, action: PayloadAction<WorkOrder>) => {
      state.workOrders.unshift(action.payload);
    },
    
    updateWorkOrder: (state, action: PayloadAction<{ id: string; updates: Partial<WorkOrder> }>) => {
      const { id, updates } = action.payload;
      const workOrder = state.workOrders.find(w => w.id === id);
      if (workOrder) {
        Object.assign(workOrder, updates);
        workOrder.updatedAt = new Date().toISOString();
      }
    },
    
    setSelectedWorkOrder: (state, action: PayloadAction<WorkOrder | null>) => {
      state.selectedWorkOrder = action.payload;
    },
    
    // Service Packages
    setServicePackages: (state, action: PayloadAction<ServicePackage[]>) => {
      state.servicePackages = action.payload;
    },
    
    addServicePackage: (state, action: PayloadAction<ServicePackage>) => {
      state.servicePackages.push(action.payload);
    },
    
    updateServicePackage: (state, action: PayloadAction<{ id: string; updates: Partial<ServicePackage> }>) => {
      const { id, updates } = action.payload;
      const package_ = state.servicePackages.find(p => p.id === id);
      if (package_) {
        Object.assign(package_, updates);
      }
    },
    
    // Metrics
    setMetrics: (state, action: PayloadAction<ServiceMetrics>) => {
      state.metrics = action.payload;
    },
    
    // Alerts
    setAlerts: (state, action: PayloadAction<ServiceAlert[]>) => {
      state.alerts = action.payload;
      state.unreadAlerts = action.payload.filter(alert => !alert.acknowledged);
    },
    
    addAlert: (state, action: PayloadAction<ServiceAlert>) => {
      state.alerts.unshift(action.payload);
      if (!action.payload.acknowledged) {
        state.unreadAlerts.unshift(action.payload);
      }
    },
    
    acknowledgeAlert: (state, action: PayloadAction<{ id: string; acknowledgedBy: string }>) => {
      const { id, acknowledgedBy } = action.payload;
      const alert = state.alerts.find(a => a.id === id);
      if (alert) {
        alert.acknowledged = true;
        alert.acknowledgedBy = acknowledgedBy;
        alert.acknowledgedAt = new Date().toISOString();
      }
      state.unreadAlerts = state.unreadAlerts.filter(a => a.id !== id);
    },
    
    resolveAlert: (state, action: PayloadAction<{ id: string; resolvedBy: string }>) => {
      const { id, resolvedBy } = action.payload;
      const alert = state.alerts.find(a => a.id === id);
      if (alert) {
        alert.resolved = true;
        alert.resolvedBy = resolvedBy;
        alert.resolvedAt = new Date().toISOString();
      }
    },
    
    // Reports
    setReports: (state, action: PayloadAction<ServiceReport[]>) => {
      state.reports = action.payload;
    },
    
    addReport: (state, action: PayloadAction<ServiceReport>) => {
      state.reports.unshift(action.payload);
    },
    
    setReportResults: (state, action: PayloadAction<any[]>) => {
      state.reportResults = action.payload;
    },
    
    // Calendar and Scheduling
    setCalendarView: (state, action: PayloadAction<'day' | 'week' | 'month'>) => {
      state.calendarView = action.payload;
    },
    
    setSelectedDate: (state, action: PayloadAction<string>) => {
      state.selectedDate = action.payload;
    },
    
    setAvailableSlots: (state, action: PayloadAction<TimeSlot[]>) => {
      state.availableSlots = action.payload;
    },
    
    // UI State
    setActiveView: (state, action: PayloadAction<ServiceState['activeView']>) => {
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
    updateSettings: (state, action: PayloadAction<Partial<ServiceSettings>>) => {
      Object.assign(state.settings, action.payload);
    },
    
    // Bulk Operations
    bulkUpdateAppointments: (state, action: PayloadAction<{ ids: string[]; updates: Partial<ServiceAppointment> }>) => {
      const { ids, updates } = action.payload;
      state.appointments.forEach(appointment => {
        if (ids.includes(appointment.id)) {
          Object.assign(appointment, updates);
          appointment.updatedAt = new Date().toISOString();
        }
      });
    },
    
    bulkUpdateWorkOrders: (state, action: PayloadAction<{ ids: string[]; updates: Partial<WorkOrder> }>) => {
      const { ids, updates } = action.payload;
      state.workOrders.forEach(workOrder => {
        if (ids.includes(workOrder.id)) {
          Object.assign(workOrder, updates);
          workOrder.updatedAt = new Date().toISOString();
        }
      });
    },
    
    // Reset
    resetServiceState: () => initialState,
  },
});

export const {
  setAppointments,
  addAppointment,
  updateAppointment,
  deleteAppointment,
  setSelectedAppointment,
  updateAppointmentFilters,
  setAdvisors,
  addAdvisor,
  updateAdvisor,
  setTechnicians,
  addTechnician,
  updateTechnician,
  setSelectedAdvisor,
  setSelectedTechnician,
  setServiceBays,
  updateServiceBay,
  setSelectedBay,
  setWorkOrders,
  addWorkOrder,
  updateWorkOrder,
  setSelectedWorkOrder,
  setServicePackages,
  addServicePackage,
  updateServicePackage,
  setMetrics,
  setAlerts,
  addAlert,
  acknowledgeAlert,
  resolveAlert,
  setReports,
  addReport,
  setReportResults,
  setCalendarView,
  setSelectedDate,
  setAvailableSlots,
  setActiveView,
  setLoading,
  setError,
  setSearchQuery,
  updateSettings,
  bulkUpdateAppointments,
  bulkUpdateWorkOrders,
  resetServiceState,
} = serviceSlice.actions;

// Selectors
export const selectAppointments = (state: { service: ServiceState }) => state.service.appointments;
export const selectSelectedAppointment = (state: { service: ServiceState }) => state.service.selectedAppointment;
export const selectAdvisors = (state: { service: ServiceState }) => state.service.advisors;
export const selectTechnicians = (state: { service: ServiceState }) => state.service.technicians;
export const selectServiceBays = (state: { service: ServiceState }) => state.service.serviceBays;
export const selectWorkOrders = (state: { service: ServiceState }) => state.service.workOrders;
export const selectServicePackages = (state: { service: ServiceState }) => state.service.servicePackages;
export const selectMetrics = (state: { service: ServiceState }) => state.service.metrics;
export const selectAlerts = (state: { service: ServiceState }) => state.service.alerts;
export const selectUnreadAlerts = (state: { service: ServiceState }) => state.service.unreadAlerts;
export const selectReports = (state: { service: ServiceState }) => state.service.reports;
export const selectCalendarView = (state: { service: ServiceState }) => state.service.calendarView;
export const selectSelectedDate = (state: { service: ServiceState }) => state.service.selectedDate;
export const selectAvailableSlots = (state: { service: ServiceState }) => state.service.availableSlots;
export const selectActiveView = (state: { service: ServiceState }) => state.service.activeView;
export const selectServiceLoading = (state: { service: ServiceState }) => state.service.loading;
export const selectServiceError = (state: { service: ServiceState }) => state.service.error;
export const selectSearchQuery = (state: { service: ServiceState }) => state.service.searchQuery;
export const selectServiceSettings = (state: { service: ServiceState }) => state.service.settings;

export default serviceSlice.reducer;
