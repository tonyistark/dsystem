import React, { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { store, useAppSelector } from './store';
import { router } from './router';
import { getTheme } from './theme';
import { selectTheme } from './store/slices/uiSlice';
import { 
  setCurrentUser, 
  setCurrentOrganization, 
  setAvailableModules, 
  setActiveModules 
} from './store/slices/platformSlice';
import { PlatformModule, DealerOrganization, User } from './types/platform';

const ThemedApp: React.FC = () => {
  const themeMode = useAppSelector(selectTheme);
  const theme = getTheme(themeMode);

  useEffect(() => {
    // Initialize platform state
    const platformUser: User = {
      id: 'user1',
      email: 'manager@voltron.com',
      firstName: 'John',
      lastName: 'Manager',
      role: {
        id: 'role-1',
        name: 'Finance Manager',
        description: 'Finance department manager',
        level: 'department',
        permissions: [],
        isCustom: false,
      },
      dealerOrganizationId: 'dealer1',
      departmentId: 'dept-finance',
      permissions: [],
      preferences: {
        theme: 'light',
        language: 'en',
        timezone: 'America/Chicago',
        dashboardLayout: {
          widgets: [],
          layout: 'grid',
          columns: 12,
        },
        notifications: {
          email: true,
          sms: true,
          push: true,
          inApp: true,
          digest: 'daily',
          categories: [],
        },
        communication: {
          preferredChannel: 'email',
          doNotDisturb: {
            enabled: false,
            schedule: {
              monday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
              tuesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
              wednesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
              thursday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
              friday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
              saturday: { isOpen: false, openTime: '09:00', closeTime: '17:00' },
              sunday: { isOpen: false, openTime: '09:00', closeTime: '17:00' },
            },
            exceptions: [],
          },
          autoResponder: {
            enabled: false,
            message: '',
            triggers: [],
          },
        },
      },
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    };

    const platformOrganization: DealerOrganization = {
      id: 'dealer1',
      name: 'Voltron Auto Group',
      type: 'dealership',
      settings: {
        timezone: 'America/Chicago',
        currency: 'USD',
        language: 'en',
        businessHours: {
          monday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
          tuesday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
          wednesday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
          thursday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
          friday: { isOpen: true, openTime: '09:00', closeTime: '18:00' },
          saturday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
          sunday: { isOpen: false, openTime: '09:00', closeTime: '17:00' },
        },
        features: {},
        integrations: {
          dms: { provider: 'cdk', config: {}, isActive: true },
          accounting: { provider: 'quickbooks', config: {}, isActive: true },
          marketing: { providers: [] },
          communication: {
            email: { provider: 'sendgrid', config: {}, isActive: true },
            sms: { provider: 'twilio', config: {}, isActive: true },
            phone: { provider: 'twilio', config: {}, isActive: true },
            chat: { provider: 'intercom', config: {}, isActive: true },
          },
          thirdParty: [],
        },
      },
      branding: {
        logo: '/logo.png',
        primaryColor: '#8b5cf6',
        secondaryColor: '#ec4899',
        fontFamily: 'Inter',
      },
      locations: [],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    };

    const availableModules: PlatformModule[] = [
      {
        id: 'navigator',
        name: 'Navigator (Financing)',
        version: '1.0.0',
        description: 'Capital One Dealer Navigator integration for financing and leads',
        category: 'financing',
        permissions: [],
        routes: [
          { path: '/navigator/dashboard', component: 'Dashboard' },
          { path: '/navigator/leads', component: 'Leads' },
          { path: '/navigator/applications', component: 'Applications' },
        ],
        widgets: [],
        apis: [],
        dependencies: [],
        isCore: true,
        isActive: true,
        config: { settings: {}, customization: {}, integrations: {} },
      },
      {
        id: 'crm',
        name: 'Enhanced CRM',
        version: '1.0.0',
        description: 'Complete customer lifecycle management',
        category: 'crm',
        permissions: [],
        routes: [{ path: '/crm', component: 'CRM Dashboard' }],
        widgets: [],
        apis: [],
        dependencies: [],
        isCore: false,
        isActive: true,
        config: { settings: {}, customization: {}, integrations: {} },
      },
      {
        id: 'inventory',
        name: 'Advanced Inventory',
        version: '1.0.0',
        description: 'Multi-source inventory management',
        category: 'inventory',
        permissions: [],
        routes: [{ path: '/inventory', component: 'Inventory Dashboard' }],
        widgets: [],
        apis: [],
        dependencies: [],
        isCore: false,
        isActive: true,
        config: { settings: {}, customization: {}, integrations: {} },
      },
      {
        id: 'service',
        name: 'Service Department',
        version: '1.0.0',
        description: 'Service operations management',
        category: 'service',
        permissions: [],
        routes: [{ path: '/service', component: 'Service Dashboard' }],
        widgets: [],
        apis: [],
        dependencies: [],
        isCore: false,
        isActive: true,
        config: { settings: {}, customization: {}, integrations: {} },
      },
      {
        id: 'integrations',
        name: 'DMS Integration Hub',
        version: '1.0.0',
        description: 'Connect and manage DMS integrations',
        category: 'marketplace',
        permissions: [],
        routes: [{ path: '/integrations', component: 'DMS Integration Hub' }],
        widgets: [],
        apis: [],
        dependencies: [],
        isCore: false,
        isActive: true,
        config: { settings: {}, customization: {}, integrations: {} },
      },
      {
        id: 'marketplace',
        name: 'App Marketplace',
        version: '1.0.0',
        description: 'Discover and install third-party applications',
        category: 'marketplace',
        permissions: [],
        routes: [{ path: '/marketplace', component: 'App Marketplace' }],
        widgets: [],
        apis: [],
        dependencies: [],
        isCore: false,
        isActive: true,
        config: { settings: {}, customization: {}, integrations: {} },
      },
      {
        id: 'data-marketplace',
        name: 'Data Marketplace',
        version: '1.0.0',
        description: 'Share and monetize dealer data insights',
        category: 'marketplace',
        permissions: [],
        routes: [{ path: '/data-marketplace', component: 'Data Marketplace' }],
        widgets: [],
        apis: [],
        dependencies: [],
        isCore: false,
        isActive: true,
        config: { settings: {}, customization: {}, integrations: {} },
      },
      {
        id: 'analytics',
        name: 'Advanced Analytics',
        version: '1.0.0',
        description: 'Business intelligence and reporting',
        category: 'analytics',
        permissions: [],
        routes: [{ path: '/analytics', component: 'Analytics Dashboard' }],
        widgets: [],
        apis: [],
        dependencies: [],
        isCore: false,
        isActive: true,
        config: { settings: {}, customization: {}, integrations: {} },
      },
    ];

    store.dispatch(setCurrentUser(platformUser));
    store.dispatch(setCurrentOrganization(platformOrganization));
    store.dispatch(setAvailableModules(availableModules));
    store.dispatch(setActiveModules(availableModules.filter(m => m.isActive)));
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  );
};

function App() {
  return (
    <Provider store={store}>
      <ThemedApp />
    </Provider>
  );
}

export default App;
