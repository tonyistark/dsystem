// DMS Integration Framework Types

export interface DMSProvider {
  id: string;
  name: string;
  description: string;
  version: string;
  supportedFeatures: DMSFeature[];
  connectionConfig: DMSConnectionConfig;
  dataMapping: DMSDataMapping;
  syncSettings: DMSSyncSettings;
  isActive: boolean;
  lastSync?: string;
  syncStatus: 'connected' | 'disconnected' | 'syncing' | 'error';
  errorMessage?: string;
}

export type DMSFeature = 
  | 'customer_sync'
  | 'vehicle_sync'
  | 'deal_sync'
  | 'inventory_sync'
  | 'service_sync'
  | 'accounting_sync'
  | 'parts_sync'
  | 'warranty_sync';

export interface DMSConnectionConfig {
  type: 'api' | 'database' | 'file' | 'webhook';
  endpoint?: string;
  database?: DatabaseConfig;
  authentication: DMSAuthentication;
  timeout: number;
  retryAttempts: number;
  rateLimiting?: RateLimitConfig;
}

export interface DatabaseConfig {
  host: string;
  port: number;
  database: string;
  schema?: string;
  connectionPool: {
    min: number;
    max: number;
    idleTimeout: number;
  };
}

export interface DMSAuthentication {
  type: 'api_key' | 'oauth' | 'basic' | 'certificate' | 'database';
  credentials: Record<string, string>;
  refreshToken?: string;
  expiresAt?: string;
}

export interface RateLimitConfig {
  requestsPerMinute: number;
  burstLimit: number;
  backoffStrategy: 'linear' | 'exponential';
}

export interface DMSDataMapping {
  customer: FieldMapping[];
  vehicle: FieldMapping[];
  deal: FieldMapping[];
  inventory: FieldMapping[];
  service: FieldMapping[];
}

export interface FieldMapping {
  platformField: string;
  dmsField: string;
  dataType: 'string' | 'number' | 'boolean' | 'date' | 'object';
  required: boolean;
  transformation?: DataTransformation;
  validation?: FieldValidation;
}

export interface DataTransformation {
  type: 'format' | 'calculate' | 'lookup' | 'combine' | 'split';
  config: Record<string, any>;
}

export interface FieldValidation {
  pattern?: string;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  allowedValues?: string[];
}

export interface DMSSyncSettings {
  frequency: 'real-time' | 'hourly' | 'daily' | 'weekly' | 'manual';
  direction: 'bidirectional' | 'platform_to_dms' | 'dms_to_platform';
  conflictResolution: 'platform_wins' | 'dms_wins' | 'latest_wins' | 'manual';
  batchSize: number;
  enabledFeatures: DMSFeature[];
  syncWindows?: SyncWindow[];
}

export interface SyncWindow {
  startTime: string;
  endTime: string;
  timezone: string;
  days: ('monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday')[];
}

export interface DMSSyncLog {
  id: string;
  providerId: string;
  feature: DMSFeature;
  startTime: string;
  endTime?: string;
  status: 'running' | 'completed' | 'failed' | 'cancelled';
  recordsProcessed: number;
  recordsSucceeded: number;
  recordsFailed: number;
  errors: DMSSyncError[];
  duration?: number;
}

export interface DMSSyncError {
  recordId?: string;
  field?: string;
  errorCode: string;
  errorMessage: string;
  severity: 'warning' | 'error' | 'critical';
  timestamp: string;
}

export interface DMSConnector {
  id: string;
  name: string;
  provider: DMSProviderType;
  version: string;
  description: string;
  author: string;
  supportedVersions: string[];
  features: DMSFeature[];
  configSchema: ConnectorConfigSchema;
  installationGuide: string;
  documentation: string;
  isOfficial: boolean;
  downloads: number;
  rating: number;
  reviews: ConnectorReview[];
  lastUpdated: string;
}

export type DMSProviderType = 
  | 'cdk'
  | 'reynolds'
  | 'dealertrack'
  | 'automate'
  | 'dominion'
  | 'quorum'
  | 'tekion'
  | 'custom';

export interface ConnectorConfigSchema {
  fields: ConfigField[];
  validation: ValidationRule[];
  dependencies: ConfigDependency[];
}

export interface ConfigField {
  name: string;
  type: 'text' | 'password' | 'select' | 'boolean' | 'number' | 'url';
  label: string;
  description: string;
  required: boolean;
  defaultValue?: any;
  options?: ConfigOption[];
  validation?: FieldValidation;
}

export interface ConfigOption {
  value: string;
  label: string;
  description?: string;
}

export interface ValidationRule {
  field: string;
  rule: 'required' | 'unique' | 'format' | 'dependency';
  config: Record<string, any>;
  message: string;
}

export interface ConfigDependency {
  field: string;
  dependsOn: string;
  condition: 'equals' | 'not_equals' | 'contains';
  value: any;
}

export interface ConnectorReview {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  pros: string[];
  cons: string[];
  createdAt: string;
  helpful: number;
}

export interface DMSIntegrationStatus {
  providerId: string;
  providerName: string;
  status: 'healthy' | 'warning' | 'error' | 'disconnected';
  lastSync: string;
  nextSync?: string;
  syncProgress?: number;
  activeConnections: number;
  totalRecords: number;
  errorCount: number;
  performance: {
    avgResponseTime: number;
    successRate: number;
    throughput: number;
  };
}

export interface DMSDataConflict {
  id: string;
  providerId: string;
  feature: DMSFeature;
  recordId: string;
  recordType: string;
  conflictType: 'field_mismatch' | 'record_missing' | 'timestamp_conflict' | 'validation_error';
  platformData: Record<string, any>;
  dmsData: Record<string, any>;
  conflictFields: string[];
  detectedAt: string;
  resolvedAt?: string;
  resolution?: 'use_platform' | 'use_dms' | 'merge' | 'manual';
  resolvedBy?: string;
}

export interface DMSWebhook {
  id: string;
  providerId: string;
  event: DMSWebhookEvent;
  url: string;
  secret: string;
  isActive: boolean;
  retryPolicy: WebhookRetryPolicy;
  lastTriggered?: string;
  successCount: number;
  failureCount: number;
}

export type DMSWebhookEvent = 
  | 'customer.created'
  | 'customer.updated'
  | 'customer.deleted'
  | 'vehicle.created'
  | 'vehicle.updated'
  | 'vehicle.sold'
  | 'deal.created'
  | 'deal.updated'
  | 'deal.finalized'
  | 'service.scheduled'
  | 'service.completed';

export interface WebhookRetryPolicy {
  maxAttempts: number;
  backoffMultiplier: number;
  maxBackoffSeconds: number;
  retryableStatusCodes: number[];
}

export interface DMSAuditLog {
  id: string;
  providerId: string;
  action: 'sync' | 'create' | 'update' | 'delete' | 'config_change';
  entityType: string;
  entityId: string;
  userId: string;
  timestamp: string;
  changes: AuditChange[];
  metadata: Record<string, any>;
}

export interface AuditChange {
  field: string;
  oldValue: any;
  newValue: any;
  source: 'platform' | 'dms' | 'user';
}

export interface DMSPerformanceMetrics {
  providerId: string;
  timeRange: {
    start: string;
    end: string;
  };
  metrics: {
    totalRequests: number;
    successfulRequests: number;
    failedRequests: number;
    avgResponseTime: number;
    maxResponseTime: number;
    minResponseTime: number;
    throughput: number;
    errorRate: number;
    uptime: number;
  };
  breakdown: {
    feature: DMSFeature;
    requests: number;
    avgResponseTime: number;
    errorRate: number;
  }[];
}

export interface DMSHealthCheck {
  providerId: string;
  status: 'healthy' | 'degraded' | 'unhealthy';
  checks: HealthCheckResult[];
  lastChecked: string;
  nextCheck: string;
}

export interface HealthCheckResult {
  name: string;
  status: 'pass' | 'fail' | 'warn';
  responseTime?: number;
  message?: string;
  details?: Record<string, any>;
}

export interface DMSMigration {
  id: string;
  name: string;
  description: string;
  fromProvider: DMSProviderType;
  toProvider: DMSProviderType;
  status: 'planned' | 'in_progress' | 'completed' | 'failed' | 'cancelled';
  startTime?: string;
  endTime?: string;
  progress: number;
  totalRecords: number;
  migratedRecords: number;
  failedRecords: number;
  estimatedCompletion?: string;
  errors: DMSSyncError[];
  rollbackPlan?: MigrationRollbackPlan;
}

export interface MigrationRollbackPlan {
  steps: RollbackStep[];
  estimatedDuration: number;
  dataBackupLocation: string;
  verificationChecks: string[];
}

export interface RollbackStep {
  id: string;
  description: string;
  action: 'restore_data' | 'revert_config' | 'cleanup' | 'verify';
  estimatedDuration: number;
  dependencies: string[];
}
