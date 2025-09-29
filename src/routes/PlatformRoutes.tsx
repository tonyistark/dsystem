import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PlatformLayout from '../layouts/PlatformLayout';
import PlatformDashboard from '../pages/Platform/PlatformDashboard';

// Import existing Voltron components (Navigator module)
import Dashboard from '../pages/Dashboard';
import LeadsList from '../pages/Leads/LeadsList';
import ApplicationsList from '../pages/Applications/ApplicationsList';
import ApplicationNew from '../pages/Applications/ApplicationNew';
import ApplicationDetail from '../pages/Applications/ApplicationDetail';
import Reports from '../pages/Reports';
import AiDmsDashboard from '../pages/DMS/AiDmsDashboard';
import Settings from '../pages/Settings';

// Placeholder components for new modules
const CRMModule = () => (
  <div style={{ padding: '24px' }}>
    <h2>Enhanced CRM Module</h2>
    <p>Complete customer lifecycle management beyond financing.</p>
  </div>
);

const InventoryModule = () => (
  <div style={{ padding: '24px' }}>
    <h2>Advanced Inventory Management</h2>
    <p>Multi-source inventory aggregation and management.</p>
  </div>
);

const ServiceModule = () => (
  <div style={{ padding: '24px' }}>
    <h2>Service Department Integration</h2>
    <p>Complete service operations and customer management.</p>
  </div>
);

const MarketingModule = () => (
  <div style={{ padding: '24px' }}>
    <h2>Marketing & Communication Hub</h2>
    <p>Omnichannel marketing and customer communication.</p>
  </div>
);

const AnalyticsModule = () => (
  <div style={{ padding: '24px' }}>
    <h2>Advanced Analytics & Reporting</h2>
    <p>Business intelligence and performance analytics.</p>
  </div>
);

const AppMarketplace = () => (
  <div style={{ padding: '24px' }}>
    <h2>Application Marketplace</h2>
    <p>Discover and install third-party applications.</p>
  </div>
);

const DataMarketplace = () => (
  <div style={{ padding: '24px' }}>
    <h2>Data Marketplace</h2>
    <p>Share and monetize dealer data insights.</p>
  </div>
);

const IntegrationHub = () => (
  <div style={{ padding: '24px' }}>
    <h2>Integration Hub</h2>
    <p>Manage DMS and third-party integrations.</p>
  </div>
);

const PlatformRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<PlatformLayout />}>
        {/* Platform Dashboard */}
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<PlatformDashboard />} />
        
        {/* Navigator Module (existing Voltron system) */}
        <Route path="navigator">
          <Route index element={<Navigate to="/navigator/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="leads" element={<LeadsList />} />
          <Route path="dms">
            <Route path=":leadId" element={<AiDmsDashboard />} />
          </Route>
          <Route path="applications">
            <Route index element={<ApplicationsList />} />
            <Route path="new" element={<ApplicationNew />} />
            <Route path=":id" element={<ApplicationDetail />} />
          </Route>
          <Route path="reports" element={<Reports />} />
        </Route>
        
        {/* Enhanced CRM Module */}
        <Route path="crm">
          <Route index element={<CRMModule />} />
          <Route path="customers" element={<CRMModule />} />
          <Route path="opportunities" element={<CRMModule />} />
          <Route path="communications" element={<CRMModule />} />
          <Route path="campaigns" element={<CRMModule />} />
        </Route>
        
        {/* Advanced Inventory Module */}
        <Route path="inventory">
          <Route index element={<InventoryModule />} />
          <Route path="vehicles" element={<InventoryModule />} />
          <Route path="pricing" element={<InventoryModule />} />
          <Route path="acquisition" element={<InventoryModule />} />
          <Route path="reconditioning" element={<InventoryModule />} />
        </Route>
        
        {/* Service Department Module */}
        <Route path="service">
          <Route index element={<ServiceModule />} />
          <Route path="appointments" element={<ServiceModule />} />
          <Route path="operations" element={<ServiceModule />} />
          <Route path="parts" element={<ServiceModule />} />
          <Route path="warranty" element={<ServiceModule />} />
        </Route>
        
        {/* Marketing Module */}
        <Route path="marketing">
          <Route index element={<MarketingModule />} />
          <Route path="campaigns" element={<MarketingModule />} />
          <Route path="social" element={<MarketingModule />} />
          <Route path="reputation" element={<MarketingModule />} />
          <Route path="muse" element={<MarketingModule />} />
        </Route>
        
        {/* Analytics Module */}
        <Route path="analytics">
          <Route index element={<AnalyticsModule />} />
          <Route path="performance" element={<AnalyticsModule />} />
          <Route path="financial" element={<AnalyticsModule />} />
          <Route path="customer" element={<AnalyticsModule />} />
          <Route path="predictive" element={<AnalyticsModule />} />
        </Route>
        
        {/* Platform Tools */}
        <Route path="marketplace" element={<AppMarketplace />} />
        <Route path="data-marketplace" element={<DataMarketplace />} />
        <Route path="integrations" element={<IntegrationHub />} />
        
        {/* Platform Settings */}
        <Route path="settings" element={<Settings />} />
        <Route path="profile" element={<Settings />} />
        
        {/* Legacy routes for backward compatibility */}
        <Route path="leads" element={<Navigate to="/navigator/leads" replace />} />
        <Route path="applications/*" element={<Navigate to="/navigator/applications" replace />} />
        <Route path="reports" element={<Navigate to="/navigator/reports" replace />} />
      </Route>
    </Routes>
  );
};

export default PlatformRoutes;
