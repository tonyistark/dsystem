// IPC Service for communication with main process
import { Application, ApplicationStatus, CreditDecision, DashboardMetrics, Dealership, Document, User } from '../types';

// Define the IPC API interface
interface IpcAPI {
  // Application Methods
  getApplications: () => Promise<Application[]>;
  getApplicationById: (id: string) => Promise<Application | null>;
  createApplication: (application: Partial<Application>) => Promise<Application>;
  updateApplication: (id: string, updates: Partial<Application>) => Promise<Application>;
  updateApplicationStatus: (id: string, status: ApplicationStatus) => Promise<Application>;
  submitApplication: (id: string) => Promise<CreditDecision>;
  
  // Dashboard Methods
  getDashboardMetrics: () => Promise<DashboardMetrics>;
  
  // User Methods
  getCurrentUser: () => Promise<User | null>;
  login: (email: string, password: string) => Promise<User>;
  logout: () => Promise<void>;
  updateUserPreferences: (preferences: Partial<User['preferences']>) => Promise<User>;
  
  // Dealership Methods
  getDealerships: () => Promise<Dealership[]>;
  getCurrentDealership: () => Promise<Dealership | null>;
  updateDealershipSettings: (id: string, settings: Partial<Dealership['settings']>) => Promise<Dealership>;
  
  // Document Methods
  uploadDocument: (applicationId: string, file: File, type: string) => Promise<Document>;
  getDocuments: (applicationId: string) => Promise<Document[]>;
  deleteDocument: (id: string) => Promise<void>;
  
  // Database Methods
  initDatabase: () => Promise<void>;
  seedDatabase: () => Promise<void>;
  
  // Utility Methods
  calculatePayment: (principal: number, rate: number, term: number) => Promise<number>;
  calculateDealStructure: (params: any) => Promise<any>;
}

// Access the IPC API exposed by the preload script
// @ts-ignore - Will be defined in preload
const ipcAPI = window.electronAPI as IpcAPI;

// Application Service
export const applicationService = {
  async getAll(): Promise<Application[]> {
    return ipcAPI.getApplications();
  },
  
  async getById(id: string): Promise<Application | null> {
    return ipcAPI.getApplicationById(id);
  },
  
  async create(application: Partial<Application>): Promise<Application> {
    return ipcAPI.createApplication(application);
  },
  
  async update(id: string, updates: Partial<Application>): Promise<Application> {
    return ipcAPI.updateApplication(id, updates);
  },
  
  async updateStatus(id: string, status: ApplicationStatus): Promise<Application> {
    return ipcAPI.updateApplicationStatus(id, status);
  },
  
  async submit(id: string): Promise<CreditDecision> {
    return ipcAPI.submitApplication(id);
  },
};

// Dashboard Service
export const dashboardService = {
  async getMetrics(): Promise<DashboardMetrics> {
    return ipcAPI.getDashboardMetrics();
  },
};

// Auth Service
export const authService = {
  async getCurrentUser(): Promise<User | null> {
    return ipcAPI.getCurrentUser();
  },
  
  async login(email: string, password: string): Promise<User> {
    return ipcAPI.login(email, password);
  },
  
  async logout(): Promise<void> {
    return ipcAPI.logout();
  },
  
  async updatePreferences(preferences: Partial<User['preferences']>): Promise<User> {
    return ipcAPI.updateUserPreferences(preferences);
  },
};

// Dealership Service
export const dealershipService = {
  async getAll(): Promise<Dealership[]> {
    return ipcAPI.getDealerships();
  },
  
  async getCurrent(): Promise<Dealership | null> {
    return ipcAPI.getCurrentDealership();
  },
  
  async updateSettings(id: string, settings: Partial<Dealership['settings']>): Promise<Dealership> {
    return ipcAPI.updateDealershipSettings(id, settings);
  },
};

// Document Service
export const documentService = {
  async upload(applicationId: string, file: File, type: string): Promise<Document> {
    return ipcAPI.uploadDocument(applicationId, file, type);
  },
  
  async getByApplication(applicationId: string): Promise<Document[]> {
    return ipcAPI.getDocuments(applicationId);
  },
  
  async delete(id: string): Promise<void> {
    return ipcAPI.deleteDocument(id);
  },
};

// Database Service
export const databaseService = {
  async init(): Promise<void> {
    return ipcAPI.initDatabase();
  },
  
  async seed(): Promise<void> {
    return ipcAPI.seedDatabase();
  },
};

// Calculator Service
export const calculatorService = {
  async calculatePayment(principal: number, rate: number, term: number): Promise<number> {
    return ipcAPI.calculatePayment(principal, rate, term);
  },
  
  async calculateDealStructure(params: any): Promise<any> {
    return ipcAPI.calculateDealStructure(params);
  },
};
