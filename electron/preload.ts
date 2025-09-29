import { contextBridge, ipcRenderer } from 'electron'

// --------- Expose some API to the Renderer process ---------
contextBridge.exposeInMainWorld('electronAPI', {
  // Application Methods
  getApplications: () => ipcRenderer.invoke('get-applications'),
  getApplicationById: (id: string) => ipcRenderer.invoke('get-application-by-id', id),
  createApplication: (application: any) => ipcRenderer.invoke('create-application', application),
  updateApplication: (id: string, updates: any) => ipcRenderer.invoke('update-application', id, updates),
  updateApplicationStatus: (id: string, status: string) => ipcRenderer.invoke('update-application-status', id, status),
  submitApplication: (id: string) => ipcRenderer.invoke('submit-application', id),
  
  // Dashboard Methods
  getDashboardMetrics: () => ipcRenderer.invoke('get-dashboard-metrics'),
  
  // User Methods
  getCurrentUser: () => ipcRenderer.invoke('get-current-user'),
  login: (email: string, password: string) => ipcRenderer.invoke('login', email, password),
  logout: () => ipcRenderer.invoke('logout'),
  updateUserPreferences: (preferences: any) => ipcRenderer.invoke('update-user-preferences', preferences),
  
  // Dealership Methods
  getDealerships: () => ipcRenderer.invoke('get-dealerships'),
  getCurrentDealership: () => ipcRenderer.invoke('get-current-dealership'),
  updateDealershipSettings: (id: string, settings: any) => ipcRenderer.invoke('update-dealership-settings', id, settings),
  
  // Document Methods
  uploadDocument: (applicationId: string, file: File, type: string) => ipcRenderer.invoke('upload-document', applicationId, file, type),
  getDocuments: (applicationId: string) => ipcRenderer.invoke('get-documents', applicationId),
  deleteDocument: (id: string) => ipcRenderer.invoke('delete-document', id),
  
  // Database Methods
  initDatabase: () => ipcRenderer.invoke('init-database'),
  seedDatabase: () => ipcRenderer.invoke('seed-database'),
  
  // Utility Methods
  calculatePayment: (principal: number, rate: number, term: number) => ipcRenderer.invoke('calculate-payment', principal, rate, term),
  calculateDealStructure: (params: any) => ipcRenderer.invoke('calculate-deal-structure', params),
})
