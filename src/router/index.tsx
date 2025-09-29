import { createHashRouter, Navigate } from 'react-router-dom';
import PlatformLayout from '../layouts/PlatformLayout';
import PlatformLayoutEnhanced from '../layouts/PlatformLayoutEnhanced';
import PlatformDashboard from '../pages/Platform/PlatformDashboard';

// Existing Voltron components (Navigator module)
import Dashboard from '../pages/Dashboard';
import ApplicationsList from '../pages/Applications/ApplicationsList';
import ApplicationNew from '../pages/Applications/ApplicationNew';
import ApplicationDetail from '../pages/Applications/ApplicationDetail';
import LeadsList from '../pages/Leads/LeadsList';
import PaymentCalculator from '../pages/Tools/PaymentCalculator';
import RateSheets from '../pages/Tools/RateSheets';
import Reports from '../pages/Reports';
import Settings from '../pages/Settings';
import Login from '../pages/Login';
import NotFound from '../pages/NotFound';

// Placeholder components for new modules
import CRMDashboard from '../pages/CRM/CRMDashboard';
import EnhancedCrmDashboard from '../pages/CRM/EnhancedCrmDashboard';
import EnhancedCrmDashboardV2 from '../pages/CRM/EnhancedCrmDashboardV2';

import AdvancedInventoryManagement from '../pages/Inventory/AdvancedInventoryManagement';

import ServiceDashboard from '../pages/Service/ServiceDashboard';

const MarketingModule = () => (
  <div style={{ padding: '24px' }}>
    <h2>Marketing & Communication Hub</h2>
    <p>Omnichannel marketing and customer communication.</p>
  </div>
);

import AnalyticsDashboard from '../pages/Analytics/AnalyticsDashboard';
import AiDmsDashboard from '../pages/DMS/AiDmsDashboard';
import AiDmsDashboardV2 from '../pages/DMS/AiDmsDashboardV2';

import AppMarketplace from '../pages/Marketplace/AppMarketplace';

import DataMarketplace from '../pages/Marketplace/DataMarketplace';
import DMSIntegrationHub from '../pages/Integration/DMSIntegrationHub';

export const router = createHashRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <PlatformLayoutEnhanced />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <PlatformDashboard />,
      },
      
      // Navigator Module (existing Voltron system)
      {
        path: 'navigator',
        children: [
          {
            index: true,
            element: <Navigate to="/navigator/dashboard" replace />,
          },
          {
            path: 'dashboard',
            element: <Dashboard />,
          },
          {
            path: 'leads',
            element: <LeadsList />,
          },
          {
            path: 'applications',
            children: [
              {
                index: true,
                element: <ApplicationsList />,
              },
              {
                path: 'new',
                element: <ApplicationNew />,
              },
              {
                path: ':id',
                element: <ApplicationDetail />,
              },
            ],
          },
          {
            path: 'tools',
            children: [
              {
                path: 'calculator',
                element: <PaymentCalculator />,
              },
              {
                path: 'rates',
                element: <RateSheets />,
              },
            ],
          },
          {
            path: 'reports',
            element: <Reports />,
          },
          {
            path: 'dms/:leadId',
            element: <AiDmsDashboardV2 />,
          },
        ],
      },
      // Enhanced CRM Module
      {
        path: 'crm',
        children: [
          {
            index: true,
            element: <EnhancedCrmDashboardV2 />,
          },
          {
            path: 'customers',
            element: <CRMDashboard />,
          },
          {
            path: 'opportunities',
            element: <CRMDashboard />,
          },
          {
            path: 'communications',
            element: <CRMDashboard />,
          },
        ],
      },
      
      // Inventory Module
      {
        path: 'inventory',
        children: [
          {
            index: true,
            element: <AdvancedInventoryManagement />,
          },
          {
            path: 'management',
            element: <AdvancedInventoryManagement />,
          },
          {
            path: 'sourcing',
            element: <AdvancedInventoryManagement />,
          },
        ],
      },
      
      // Service Department Module
      {
        path: 'service',
        children: [
          {
            index: true,
            element: <ServiceDashboard />,
          },
          {
            path: 'appointments',
            element: <ServiceDashboard />,
          },
          {
            path: 'operations',
            element: <ServiceDashboard />,
          },
        ],
      },
      
      // Marketing Module
      {
        path: 'marketing',
        children: [
          {
            index: true,
            element: <MarketingModule />,
          },
          {
            path: 'campaigns',
            element: <MarketingModule />,
          },
          {
            path: 'social',
            element: <MarketingModule />,
          },
        ],
      },
      
      // Analytics Module
      {
        path: 'analytics',
        children: [
          {
            index: true,
            element: <AnalyticsDashboard />,
          },
          {
            path: 'performance',
            element: <AnalyticsDashboard />,
          },
          {
            path: 'financial',
            element: <AnalyticsDashboard />,
          },
        ],
      },
      // Platform Tools
      {
        path: 'marketplace',
        element: <AppMarketplace />,
      },
      {
        path: 'data-marketplace',
        element: <DataMarketplace />,
      },
      {
        path: 'integrations',
        element: <DMSIntegrationHub />,
      },
      
      // Platform Settings
      {
        path: 'settings',
        element: <Settings />,
      },
      
      // Legacy routes for backward compatibility
      {
        path: 'leads',
        element: <Navigate to="/navigator/leads" replace />,
      },
      {
        path: 'applications',
        element: <Navigate to="/navigator/applications" replace />,
      },
      {
        path: 'reports',
        element: <Navigate to="/navigator/reports" replace />,
      },
      {
        path: 'tools',
        element: <Navigate to="/navigator/tools" replace />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
