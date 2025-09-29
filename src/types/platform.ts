// Platform-wide types and interfaces

export interface DealerOrganization {
  id: string;
  name: string;
  type: 'group' | 'dealership' | 'department';
  parentId?: string;
  settings: DealerSettings;
  branding: DealerBranding;
  locations: DealerLocation[];
  createdAt: string;
  updatedAt: string;
}

export interface DealerSettings {
  timezone: string;
  currency: string;
  language: string;
  businessHours: BusinessHours;
  features: FeatureFlags;
  integrations: IntegrationSettings;
}

export interface DealerBranding {
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  customCss?: string;
}

export interface DealerLocation {
  id: string;
  name: string;
  address: Address;
  phone: string;
  email: string;
  departments: Department[];
  isActive: boolean;
}

export interface Department {
  id: string;
  name: string;
  type: 'sales' | 'service' | 'parts' | 'finance' | 'bdc';
  manager: string;
  staff: string[];
  settings: DepartmentSettings;
}

export interface DepartmentSettings {
  operatingHours: BusinessHours;
  capacity: number;
  specializations: string[];
  permissions: Permission[];
}

export interface BusinessHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface DayHours {
  isOpen: boolean;
  openTime: string;
  closeTime: string;
  breaks?: TimeSlot[];
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  dealerOrganizationId: string;
  departmentId?: string;
  permissions: Permission[];
  preferences: UserPreferences;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserRole {
  id: string;
  name: string;
  description: string;
  level: 'system' | 'group' | 'dealership' | 'department';
  permissions: Permission[];
  isCustom: boolean;
}

export interface Permission {
  resource: string;
  action: 'create' | 'read' | 'update' | 'delete' | 'execute';
  scope: 'own' | 'department' | 'dealership' | 'group' | 'all';
  conditions?: PermissionCondition[];
}

export interface PermissionCondition {
  field: string;
  operator: 'equals' | 'contains' | 'in' | 'greater_than' | 'less_than';
  value: any;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: string;
  timezone: string;
  dashboardLayout: DashboardLayout;
  notifications: NotificationPreferences;
  communication: CommunicationPreferences;
}

export interface DashboardLayout {
  widgets: DashboardWidget[];
  layout: 'grid' | 'list' | 'custom';
  columns: number;
}

export interface DashboardWidget {
  id: string;
  type: string;
  title: string;
  position: WidgetPosition;
  size: WidgetSize;
  config: Record<string, any>;
  isVisible: boolean;
  permissions?: Permission[];
}

export interface WidgetPosition {
  x: number;
  y: number;
}

export interface WidgetSize {
  width: number;
  height: number;
}

export interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  inApp: boolean;
  digest: 'immediate' | 'hourly' | 'daily' | 'weekly';
  categories: NotificationCategory[];
}

export interface NotificationCategory {
  type: string;
  enabled: boolean;
  channels: ('email' | 'sms' | 'push' | 'inApp')[];
}

export interface CommunicationPreferences {
  preferredChannel: 'email' | 'sms' | 'phone' | 'chat';
  doNotDisturb: DoNotDisturbSettings;
  autoResponder: AutoResponderSettings;
}

export interface DoNotDisturbSettings {
  enabled: boolean;
  schedule: BusinessHours;
  exceptions: string[];
}

export interface AutoResponderSettings {
  enabled: boolean;
  message: string;
  triggers: string[];
}

export interface FeatureFlags {
  [key: string]: boolean;
}

export interface IntegrationSettings {
  dms: DMSIntegration;
  accounting: AccountingIntegration;
  marketing: MarketingIntegration;
  communication: CommunicationIntegration;
  thirdParty: ThirdPartyIntegration[];
}

export interface DMSIntegration {
  provider: 'cdk' | 'reynolds' | 'dealertrack' | 'custom';
  config: Record<string, any>;
  isActive: boolean;
  lastSync?: string;
}

export interface AccountingIntegration {
  provider: 'quickbooks' | 'sage' | 'custom';
  config: Record<string, any>;
  isActive: boolean;
  lastSync?: string;
}

export interface MarketingIntegration {
  providers: MarketingProvider[];
}

export interface MarketingProvider {
  name: string;
  type: 'email' | 'social' | 'advertising' | 'analytics';
  config: Record<string, any>;
  isActive: boolean;
}

export interface CommunicationIntegration {
  email: EmailProvider;
  sms: SMSProvider;
  phone: PhoneProvider;
  chat: ChatProvider;
}

export interface EmailProvider {
  provider: 'sendgrid' | 'mailgun' | 'ses' | 'custom';
  config: Record<string, any>;
  isActive: boolean;
}

export interface SMSProvider {
  provider: 'twilio' | 'messagebird' | 'custom';
  config: Record<string, any>;
  isActive: boolean;
}

export interface PhoneProvider {
  provider: 'twilio' | 'ringcentral' | 'custom';
  config: Record<string, any>;
  isActive: boolean;
}

export interface ChatProvider {
  provider: 'intercom' | 'zendesk' | 'custom';
  config: Record<string, any>;
  isActive: boolean;
}

export interface ThirdPartyIntegration {
  id: string;
  name: string;
  provider: string;
  category: string;
  config: Record<string, any>;
  isActive: boolean;
  installedAt: string;
  lastUsed?: string;
}

// Platform Module System
export interface PlatformModule {
  id: string;
  name: string;
  version: string;
  description: string;
  category: ModuleCategory;
  permissions: Permission[];
  routes: ModuleRoute[];
  widgets: WidgetDefinition[];
  apis: APIEndpoint[];
  dependencies: ModuleDependency[];
  isCore: boolean;
  isActive: boolean;
  config: ModuleConfig;
}

export type ModuleCategory = 
  | 'financing' 
  | 'crm' 
  | 'inventory' 
  | 'service' 
  | 'sales'
  | 'marketing' 
  | 'analytics' 
  | 'communication' 
  | 'integration' 
  | 'marketplace'
  | 'utility';

export interface ModuleRoute {
  path: string;
  component: string;
  permissions?: Permission[];
  exact?: boolean;
  children?: ModuleRoute[];
}

export interface WidgetDefinition {
  id: string;
  name: string;
  description: string;
  component: string;
  defaultSize: WidgetSize;
  minSize: WidgetSize;
  maxSize: WidgetSize;
  configSchema: Record<string, any>;
  permissions?: Permission[];
}

export interface APIEndpoint {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  permissions?: Permission[];
  rateLimit?: RateLimit;
}

export interface RateLimit {
  requests: number;
  window: number; // seconds
  scope: 'user' | 'dealership' | 'global';
}

export interface ModuleDependency {
  moduleId: string;
  version: string;
  required: boolean;
}

export interface ModuleConfig {
  settings: Record<string, any>;
  customization: Record<string, any>;
  integrations: Record<string, any>;
}

// Application Marketplace
export interface MarketplaceApp {
  id: string;
  name: string;
  description: string;
  vendor: AppVendor;
  category: ModuleCategory;
  pricing: AppPricing;
  features: string[];
  screenshots: string[];
  documentation: string;
  support: AppSupport;
  ratings: AppRatings;
  compatibility: AppCompatibility;
  installation: AppInstallation;
  isVerified: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
  provides?: string[]; // What functionality this app provides to the platform
}

export interface AppVendor {
  id: string;
  name: string;
  email: string;
  website: string;
  support: string;
  isVerified: boolean;
}

export interface AppPricing {
  model: 'free' | 'subscription' | 'one-time' | 'usage-based';
  price: number;
  currency: string;
  billingCycle?: 'monthly' | 'yearly';
  tiers?: PricingTier[];
  trialDays?: number;
}

export interface PricingTier {
  name: string;
  price: number;
  features: string[];
  limits: Record<string, number>;
}

export interface AppSupport {
  documentation: string;
  email: string;
  phone?: string;
  chat?: string;
  hours: BusinessHours;
}

export interface AppRatings {
  average: number;
  total: number;
  distribution: Record<number, number>;
  reviews: AppReview[];
}

export interface AppReview {
  id: string;
  userId: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
  isVerified: boolean;
}

export interface AppCompatibility {
  platformVersion: string;
  modules: string[];
  integrations: string[];
  requirements: AppRequirement[];
}

export interface AppRequirement {
  type: 'permission' | 'integration' | 'feature';
  name: string;
  required: boolean;
}

export interface AppInstallation {
  steps: InstallationStep[];
  configuration: ConfigurationField[];
  permissions: Permission[];
  webhooks: WebhookDefinition[];
}

export interface InstallationStep {
  id: string;
  title: string;
  description: string;
  type: 'config' | 'permission' | 'integration' | 'verification';
  required: boolean;
  order: number;
}

export interface ConfigurationField {
  name: string;
  type: 'text' | 'password' | 'select' | 'boolean' | 'number';
  label: string;
  description?: string;
  required: boolean;
  options?: ConfigOption[];
  validation?: FieldValidation;
}

export interface ConfigOption {
  value: string;
  label: string;
}

export interface FieldValidation {
  pattern?: string;
  min?: number;
  max?: number;
  message: string;
}

export interface WebhookDefinition {
  event: string;
  url: string;
  method: 'POST' | 'PUT';
  headers?: Record<string, string>;
  retry: RetryPolicy;
}

export interface RetryPolicy {
  attempts: number;
  backoff: 'linear' | 'exponential';
  delay: number;
}

// Data Marketplace
export interface DataProduct {
  id: string;
  name: string;
  description: string;
  category: DataCategory;
  provider: DataProvider;
  schema: DataSchema;
  pricing: DataPricing;
  quality: DataQuality;
  access: DataAccess;
  samples: DataSample[];
  usage: DataUsage;
  compliance: DataCompliance;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type DataCategory = 
  | 'market_intelligence' 
  | 'customer_insights' 
  | 'inventory_trends' 
  | 'pricing_data' 
  | 'service_patterns' 
  | 'marketing_performance';

export interface DataProvider {
  dealerOrganizationId: string;
  name: string;
  reputation: number;
  totalProducts: number;
  totalSales: number;
}

export interface DataSchema {
  fields: DataField[];
  format: 'json' | 'csv' | 'xml' | 'parquet';
  updateFrequency: 'real-time' | 'hourly' | 'daily' | 'weekly' | 'monthly';
  retention: number; // days
}

export interface DataField {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'object' | 'array';
  description: string;
  required: boolean;
  sensitive: boolean;
  anonymized: boolean;
}

export interface DataPricing {
  model: 'subscription' | 'per-query' | 'volume-based' | 'credit-based';
  basePrice: number;
  currency: string;
  tiers?: DataPricingTier[];
  credits?: CreditSystem;
}

export interface DataPricingTier {
  name: string;
  minVolume: number;
  maxVolume: number;
  pricePerUnit: number;
}

export interface CreditSystem {
  costPerQuery: number;
  costPerRecord: number;
  bulkDiscounts: BulkDiscount[];
}

export interface BulkDiscount {
  minCredits: number;
  discountPercent: number;
}

export interface DataQuality {
  completeness: number; // percentage
  accuracy: number; // percentage
  freshness: number; // hours since last update
  consistency: number; // percentage
  score: number; // overall quality score
  lastAssessed: string;
}

export interface DataAccess {
  method: 'api' | 'download' | 'streaming';
  authentication: 'api-key' | 'oauth' | 'jwt';
  rateLimit: RateLimit;
  regions: string[];
  encryption: boolean;
}

export interface DataSample {
  id: string;
  name: string;
  description: string;
  recordCount: number;
  downloadUrl: string;
  expiresAt: string;
}

export interface DataUsage {
  totalQueries: number;
  totalRecords: number;
  activeSubscribers: number;
  revenue: number;
  avgRating: number;
  lastUsed: string;
}

export interface DataCompliance {
  gdprCompliant: boolean;
  ccpaCompliant: boolean;
  hipaaCompliant: boolean;
  pciCompliant: boolean;
  certifications: string[];
  privacyLevel: 'public' | 'anonymized' | 'aggregated' | 'restricted';
}
