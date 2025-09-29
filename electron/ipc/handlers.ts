import { ipcMain } from 'electron';
// import { v4 as uuidv4 } from 'uuid';
// import { getDatabase } from '../../src/db';
// import * as schema from '../../src/db/schema';
// import { eq } from 'drizzle-orm';

// Mock UUID function for now
const uuidv4 = () => Math.random().toString(36).substring(2) + Date.now().toString(36);

// Application handlers
export function setupApplicationHandlers() {
  ipcMain.handle('get-applications', async () => {
    const db = getDatabase();
    const applications = await db.select().from(schema.applications);
    return applications.map(app => ({
      ...app,
      applicant: JSON.parse(app.applicant),
      coApplicant: app.coApplicant ? JSON.parse(app.coApplicant) : null,
      vehicle: app.vehicle ? JSON.parse(app.vehicle) : null,
      dealStructure: app.dealStructure ? JSON.parse(app.dealStructure) : null,
      decision: app.decision ? JSON.parse(app.decision) : null,
    }));
  });

  ipcMain.handle('get-application-by-id', async (event, id: string) => {
    const db = getDatabase();
    const [application] = await db
      .select()
      .from(schema.applications)
      .where(eq(schema.applications.id, id));
    
    if (!application) return null;
    
    return {
      ...application,
      applicant: JSON.parse(application.applicant),
      coApplicant: application.coApplicant ? JSON.parse(application.coApplicant) : null,
      vehicle: application.vehicle ? JSON.parse(application.vehicle) : null,
      dealStructure: application.dealStructure ? JSON.parse(application.dealStructure) : null,
      decision: application.decision ? JSON.parse(application.decision) : null,
    };
  });

  ipcMain.handle('create-application', async (event, applicationData: any) => {
    const db = getDatabase();
    const id = uuidv4();
    const now = new Date().toISOString();
    
    const newApplication = {
      id,
      dealershipId: applicationData.dealershipId,
      applicant: JSON.stringify(applicationData.applicant),
      coApplicant: applicationData.coApplicant ? JSON.stringify(applicationData.coApplicant) : null,
      vehicle: applicationData.vehicle ? JSON.stringify(applicationData.vehicle) : null,
      status: applicationData.status || 'draft',
      dealStructure: applicationData.dealStructure ? JSON.stringify(applicationData.dealStructure) : null,
      decision: null,
      createdAt: now,
      updatedAt: now,
      submittedBy: applicationData.submittedBy,
    };
    
    await db.insert(schema.applications).values(newApplication);
    
    return {
      ...newApplication,
      applicant: applicationData.applicant,
      coApplicant: applicationData.coApplicant,
      vehicle: applicationData.vehicle,
      dealStructure: applicationData.dealStructure,
      decision: null,
    };
  });

  ipcMain.handle('update-application', async (event, id: string, updates: any) => {
    const db = getDatabase();
    const now = new Date().toISOString();
    
    const updateData: any = {
      ...updates,
      updatedAt: now,
    };
    
    if (updates.applicant) updateData.applicant = JSON.stringify(updates.applicant);
    if (updates.coApplicant) updateData.coApplicant = JSON.stringify(updates.coApplicant);
    if (updates.vehicle) updateData.vehicle = JSON.stringify(updates.vehicle);
    if (updates.dealStructure) updateData.dealStructure = JSON.stringify(updates.dealStructure);
    if (updates.decision) updateData.decision = JSON.stringify(updates.decision);
    
    await db
      .update(schema.applications)
      .set(updateData)
      .where(eq(schema.applications.id, id));
    
    return ipcMain.handle('get-application-by-id', event, id);
  });

  ipcMain.handle('update-application-status', async (event, id: string, status: string) => {
    const db = getDatabase();
    const now = new Date().toISOString();
    
    await db
      .update(schema.applications)
      .set({ status, updatedAt: now })
      .where(eq(schema.applications.id, id));
    
    return ipcMain.handle('get-application-by-id', event, id);
  });

  ipcMain.handle('submit-application', async (event, id: string) => {
    // Mock decision engine
    const decision = {
      id: uuidv4(),
      applicationId: id,
      decision: Math.random() > 0.3 ? 'APPROVED' : 'DECLINED',
      timestamp: new Date().toISOString(),
      creditTier: Math.random() > 0.5 ? 'A' : 'B',
      approvedAmount: Math.floor(Math.random() * 50000) + 10000,
      approvedTerms: [36, 48, 60, 72],
      interestRates: {
        '36': 3.99,
        '48': 4.49,
        '60': 4.99,
        '72': 5.49,
      },
      stipulations: [],
      declineReasons: [],
      bureauData: {
        creditScore: Math.floor(Math.random() * 200) + 600,
        bureau: 'Experian',
        pullDate: new Date().toISOString(),
      },
    };
    
    const db = getDatabase();
    const now = new Date().toISOString();
    
    await db
      .update(schema.applications)
      .set({
        status: decision.decision === 'APPROVED' ? 'approved' : 'declined',
        decision: JSON.stringify(decision),
        updatedAt: now,
      })
      .where(eq(schema.applications.id, id));
    
    return decision;
  });
}

// Dashboard handlers
export function setupDashboardHandlers() {
  ipcMain.handle('get-dashboard-metrics', async () => {
    const db = getDatabase();
    const applications = await db.select().from(schema.applications);
    
    const today = new Date().toISOString().split('T')[0];
    const applicationsToday = applications.filter(app => 
      app.createdAt.startsWith(today)
    ).length;
    
    const approved = applications.filter(app => app.status === 'approved').length;
    const approvalRate = applications.length > 0 ? (approved / applications.length) * 100 : 0;
    
    return {
      applicationsToday,
      applicationsTrend: 15.5,
      approvalRate,
      approvalRateTrend: -2.3,
      fundingPipeline: {
        pending: applications.filter(app => app.status === 'in_review').length,
        funded: applications.filter(app => app.status === 'funded').length,
      },
      averageTimeToFund: 18.5,
      topSalespeople: [
        { id: '1', name: 'John Smith', applications: 45, approvals: 38, fundedAmount: 850000, approvalRate: 84.4 },
        { id: '2', name: 'Sarah Johnson', applications: 42, approvals: 35, fundedAmount: 780000, approvalRate: 83.3 },
      ],
    };
  });
}

// User handlers  
export function setupUserHandlers() {
  ipcMain.handle('get-current-user', async () => {
    // Mock current user
    return {
      id: 'user1',
      dealershipId: 'dealer1',
      email: 'manager@voltron.com',
      firstName: 'John',
      lastName: 'Manager',
      role: 'finance_manager',
      permissions: {
        canSubmitApplications: true,
        canApproveContracts: true,
        canViewReports: true,
        canManageUsers: false,
        maxApprovalAmount: 100000,
      },
      preferences: {
        defaultView: '/dashboard',
        notificationSettings: {
          email: true,
          sms: true,
          inApp: true,
        },
        language: 'en',
        timezone: 'America/Chicago',
        theme: 'light',
      },
      active: true,
      createdAt: '2024-01-01T00:00:00Z',
    };
  });

  ipcMain.handle('login', async (event, email: string, password: string) => {
    // Mock login
    return {
      id: 'user1',
      dealershipId: 'dealer1',
      email,
      firstName: 'John',
      lastName: 'Manager',
      role: 'finance_manager',
      permissions: {
        canSubmitApplications: true,
        canApproveContracts: true,
        canViewReports: true,
        canManageUsers: false,
        maxApprovalAmount: 100000,
      },
      preferences: {
        defaultView: '/dashboard',
        notificationSettings: {
          email: true,
          sms: true,
          inApp: true,
        },
        language: 'en',
        timezone: 'America/Chicago',
        theme: 'light',
      },
      active: true,
      createdAt: '2024-01-01T00:00:00Z',
    };
  });

  ipcMain.handle('logout', async () => {
    // Mock logout
    return;
  });

  ipcMain.handle('update-user-preferences', async (event, preferences: any) => {
    // Mock update preferences
    return {
      id: 'user1',
      dealershipId: 'dealer1',
      email: 'manager@voltron.com',
      firstName: 'John',
      lastName: 'Manager',
      role: 'finance_manager',
      permissions: {
        canSubmitApplications: true,
        canApproveContracts: true,
        canViewReports: true,
        canManageUsers: false,
        maxApprovalAmount: 100000,
      },
      preferences: {
        ...preferences,
      },
      active: true,
      createdAt: '2024-01-01T00:00:00Z',
    };
  });
}

// Dealership handlers
export function setupDealershipHandlers() {
  ipcMain.handle('get-dealerships', async () => {
    const db = getDatabase();
    const dealerships = await db.select().from(schema.dealerships);
    return dealerships.map(d => ({
      ...d,
      address: JSON.parse(d.address),
      settings: JSON.parse(d.settings),
    }));
  });

  ipcMain.handle('get-current-dealership', async () => {
    // Mock current dealership
    return {
      id: 'dealer1',
      legalName: 'Voltron Auto Group',
      dbaName: 'Voltron Motors',
      dealerLicense: 'DLR-2024-001',
      phone: '555-123-4567',
      website: 'https://voltronmotors.com',
      address: {
        street: '123 Auto Plaza',
        city: 'Dallas',
        state: 'TX',
        zip: '75201',
      },
      settings: {
        autoDecisionEnabled: true,
        maxAdvanceAmount: 150000,
        reservePercentage: 2.5,
        fundingMethod: 'ACH',
        requireStipulationClearing: true,
      },
      active: true,
      createdAt: '2024-01-01T00:00:00Z',
    };
  });

  ipcMain.handle('update-dealership-settings', async (event, id: string, settings: any) => {
    const db = getDatabase();
    
    await db
      .update(schema.dealerships)
      .set({ settings: JSON.stringify(settings) })
      .where(eq(schema.dealerships.id, id));
    
    const [dealership] = await db
      .select()
      .from(schema.dealerships)
      .where(eq(schema.dealerships.id, id));
    
    return {
      ...dealership,
      address: JSON.parse(dealership.address),
      settings: JSON.parse(dealership.settings),
    };
  });
}

// Document handlers
export function setupDocumentHandlers() {
  ipcMain.handle('upload-document', async (event, applicationId: string, file: any, type: string) => {
    const db = getDatabase();
    const id = uuidv4();
    
    const newDocument = {
      id,
      applicationId,
      type,
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type,
      uploadedBy: 'user1',
      uploadedAt: new Date().toISOString(),
      ocrProcessed: 0,
      extractedData: null,
      path: file.path,
    };
    
    await db.insert(schema.documents).values(newDocument);
    
    return newDocument;
  });

  ipcMain.handle('get-documents', async (event, applicationId: string) => {
    const db = getDatabase();
    const documents = await db
      .select()
      .from(schema.documents)
      .where(eq(schema.documents.applicationId, applicationId));
    
    return documents;
  });

  ipcMain.handle('delete-document', async (event, id: string) => {
    const db = getDatabase();
    await db.delete(schema.documents).where(eq(schema.documents.id, id));
  });
}

// Database handlers
export function setupDatabaseHandlers() {
  ipcMain.handle('init-database', async () => {
    // Database is initialized in main process
    return;
  });

  ipcMain.handle('seed-database', async () => {
    const db = getDatabase();
    
    // Create mock dealership
    const dealership = {
      id: 'dealer1',
      legalName: 'Voltron Auto Group',
      dbaName: 'Voltron Motors',
      taxId: null,
      dealerLicense: 'DLR-2024-001',
      phone: '555-123-4567',
      website: 'https://voltronmotors.com',
      address: JSON.stringify({
        street: '123 Auto Plaza',
        city: 'Dallas',
        state: 'TX',
        zip: '75201',
      }),
      settings: JSON.stringify({
        autoDecisionEnabled: true,
        maxAdvanceAmount: 150000,
        reservePercentage: 2.5,
        fundingMethod: 'ACH',
        requireStipulationClearing: true,
      }),
      active: 1,
      createdAt: new Date().toISOString(),
    };
    
    await db.insert(schema.dealerships).values(dealership).onConflictDoNothing();
    
    // Create mock user
    const user = {
      id: 'user1',
      dealershipId: 'dealer1',
      email: 'manager@voltron.com',
      firstName: 'John',
      lastName: 'Manager',
      role: 'finance_manager',
      permissions: JSON.stringify({
        canSubmitApplications: true,
        canApproveContracts: true,
        canViewReports: true,
        canManageUsers: false,
        maxApprovalAmount: 100000,
      }),
      preferences: JSON.stringify({
        defaultView: '/dashboard',
        notificationSettings: {
          email: true,
          sms: true,
          inApp: true,
        },
        language: 'en',
        timezone: 'America/Chicago',
        theme: 'light',
      }),
      active: 1,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    };
    
    await db.insert(schema.users).values(user).onConflictDoNothing();
  });
}

// Calculator handlers
export function setupCalculatorHandlers() {
  ipcMain.handle('calculate-payment', async (event, principal: number, rate: number, term: number) => {
    const monthlyRate = rate / 100 / 12;
    if (monthlyRate === 0) {
      return principal / term;
    }
    const payment = principal * 
      (monthlyRate * Math.pow(1 + monthlyRate, term)) / 
      (Math.pow(1 + monthlyRate, term) - 1);
    return Math.round(payment * 100) / 100;
  });

  ipcMain.handle('calculate-deal-structure', async (event, params: any) => {
    // Mock deal structure calculation
    const amountFinanced = params.vehiclePrice - params.downPayment - params.tradeInValue + params.fees.total;
    const monthlyPayment = await ipcMain.handle('calculate-payment', event, amountFinanced, params.apr, params.termMonths);
    
    return {
      amountFinanced,
      monthlyPayment,
      totalOfPayments: monthlyPayment * params.termMonths,
      financeCharge: (monthlyPayment * params.termMonths) - amountFinanced,
    };
  });
}

// Export all setup functions
export function setupIpcHandlers() {
  setupApplicationHandlers();
  setupDashboardHandlers();
  setupUserHandlers();
  setupDealershipHandlers();
  setupDocumentHandlers();
  setupDatabaseHandlers();
  setupCalculatorHandlers();
}
