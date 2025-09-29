"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("electronAPI", {
  // Application Methods
  getApplications: () => electron.ipcRenderer.invoke("get-applications"),
  getApplicationById: (id) => electron.ipcRenderer.invoke("get-application-by-id", id),
  createApplication: (application) => electron.ipcRenderer.invoke("create-application", application),
  updateApplication: (id, updates) => electron.ipcRenderer.invoke("update-application", id, updates),
  updateApplicationStatus: (id, status) => electron.ipcRenderer.invoke("update-application-status", id, status),
  submitApplication: (id) => electron.ipcRenderer.invoke("submit-application", id),
  // Dashboard Methods
  getDashboardMetrics: () => electron.ipcRenderer.invoke("get-dashboard-metrics"),
  // User Methods
  getCurrentUser: () => electron.ipcRenderer.invoke("get-current-user"),
  login: (email, password) => electron.ipcRenderer.invoke("login", email, password),
  logout: () => electron.ipcRenderer.invoke("logout"),
  updateUserPreferences: (preferences) => electron.ipcRenderer.invoke("update-user-preferences", preferences),
  // Dealership Methods
  getDealerships: () => electron.ipcRenderer.invoke("get-dealerships"),
  getCurrentDealership: () => electron.ipcRenderer.invoke("get-current-dealership"),
  updateDealershipSettings: (id, settings) => electron.ipcRenderer.invoke("update-dealership-settings", id, settings),
  // Document Methods
  uploadDocument: (applicationId, file, type) => electron.ipcRenderer.invoke("upload-document", applicationId, file, type),
  getDocuments: (applicationId) => electron.ipcRenderer.invoke("get-documents", applicationId),
  deleteDocument: (id) => electron.ipcRenderer.invoke("delete-document", id),
  // Database Methods
  initDatabase: () => electron.ipcRenderer.invoke("init-database"),
  seedDatabase: () => electron.ipcRenderer.invoke("seed-database"),
  // Utility Methods
  calculatePayment: (principal, rate, term) => electron.ipcRenderer.invoke("calculate-payment", principal, rate, term),
  calculateDealStructure: (params) => electron.ipcRenderer.invoke("calculate-deal-structure", params)
});
