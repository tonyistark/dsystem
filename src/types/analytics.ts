// Advanced Analytics and Reporting Types

export interface AnalyticsDashboard {
  id: string;
  name: string;
  description: string;
  category: DashboardCategory;
  widgets: AnalyticsWidget[];
  layout: DashboardLayout;
  permissions: DashboardPermission[];
  isPublic: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  lastViewed?: string;
  viewCount: number;
  tags: string[];
}

export type DashboardCategory = 
  | 'executive'
  | 'sales'
  | 'service'
  | 'finance'
  | 'marketing'
  | 'operations'
  | 'custom';

export interface AnalyticsWidget {
  id: string;
  type: WidgetType;
  title: string;
  description?: string;
  dataSource: DataSource;
  configuration: WidgetConfiguration;
  position: WidgetPosition;
  size: WidgetSize;
  refreshInterval: number; // minutes
  lastRefresh?: string;
  isVisible: boolean;
  permissions: string[];
}

export type WidgetType = 
  | 'kpi_card'
  | 'line_chart'
  | 'bar_chart'
  | 'pie_chart'
  | 'area_chart'
  | 'scatter_plot'
  | 'heatmap'
  | 'gauge'
  | 'table'
  | 'funnel'
  | 'waterfall'
  | 'treemap'
  | 'sankey'
  | 'custom';

export interface DataSource {
  id: string;
  name: string;
  type: DataSourceType;
  connection: DataConnection;
  query: DataQuery;
  cache: CacheConfiguration;
  security: DataSecurity;
}

export type DataSourceType = 
  | 'database'
  | 'api'
  | 'file'
  | 'real_time'
  | 'calculated'
  | 'external';

export interface DataConnection {
  type: 'postgres' | 'mysql' | 'mongodb' | 'rest_api' | 'graphql' | 'csv' | 'json';
  host?: string;
  port?: number;
  database?: string;
  username?: string;
  password?: string; // encrypted
  url?: string;
  headers?: Record<string, string>;
  authentication?: AuthenticationConfig;
}

export interface AuthenticationConfig {
  type: 'none' | 'basic' | 'bearer' | 'api_key' | 'oauth';
  credentials: Record<string, string>;
}

export interface DataQuery {
  sql?: string;
  aggregations: Aggregation[];
  filters: FilterCondition[];
  groupBy: string[];
  orderBy: OrderByClause[];
  limit?: number;
  parameters: QueryParameter[];
}

export interface Aggregation {
  field: string;
  function: AggregationFunction;
  alias?: string;
}

export type AggregationFunction = 
  | 'count'
  | 'sum'
  | 'avg'
  | 'min'
  | 'max'
  | 'median'
  | 'stddev'
  | 'variance'
  | 'distinct_count';

export interface FilterCondition {
  field: string;
  operator: FilterOperator;
  value: any;
  dataType: 'string' | 'number' | 'date' | 'boolean';
  logicalOperator?: 'AND' | 'OR';
}

export type FilterOperator = 
  | 'equals'
  | 'not_equals'
  | 'greater_than'
  | 'less_than'
  | 'greater_than_or_equal'
  | 'less_than_or_equal'
  | 'contains'
  | 'starts_with'
  | 'ends_with'
  | 'in'
  | 'not_in'
  | 'is_null'
  | 'is_not_null'
  | 'between';

export interface OrderByClause {
  field: string;
  direction: 'ASC' | 'DESC';
}

export interface QueryParameter {
  name: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'array';
  defaultValue?: any;
  required: boolean;
  description?: string;
}

export interface CacheConfiguration {
  enabled: boolean;
  ttl: number; // seconds
  strategy: 'memory' | 'redis' | 'database';
  invalidationRules: InvalidationRule[];
}

export interface InvalidationRule {
  trigger: 'time' | 'data_change' | 'manual';
  condition?: string;
}

export interface DataSecurity {
  encryption: boolean;
  accessControl: AccessControlRule[];
  auditLog: boolean;
  dataClassification: DataClassification;
}

export interface AccessControlRule {
  role: string;
  permissions: ('read' | 'write' | 'delete')[];
  conditions?: string[];
}

export type DataClassification = 'public' | 'internal' | 'confidential' | 'restricted';

export interface WidgetConfiguration {
  chartOptions: ChartOptions;
  dataMapping: DataMapping;
  formatting: FormattingOptions;
  interactions: InteractionOptions;
  alerts: AlertConfiguration[];
}

export interface ChartOptions {
  theme: 'light' | 'dark' | 'custom';
  colors: string[];
  legend: LegendOptions;
  axes: AxisOptions;
  tooltip: TooltipOptions;
  animation: AnimationOptions;
}

export interface LegendOptions {
  show: boolean;
  position: 'top' | 'bottom' | 'left' | 'right';
  align: 'start' | 'center' | 'end';
}

export interface AxisOptions {
  x: AxisConfig;
  y: AxisConfig;
}

export interface AxisConfig {
  show: boolean;
  title?: string;
  type: 'linear' | 'logarithmic' | 'category' | 'time';
  min?: number;
  max?: number;
  format?: string;
  gridLines: boolean;
}

export interface TooltipOptions {
  show: boolean;
  format: string;
  backgroundColor?: string;
  borderColor?: string;
}

export interface AnimationOptions {
  enabled: boolean;
  duration: number;
  easing: 'linear' | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out';
}

export interface DataMapping {
  x: string;
  y: string[];
  series?: string;
  size?: string;
  color?: string;
  label?: string;
}

export interface FormattingOptions {
  numberFormat: NumberFormat;
  dateFormat: string;
  currencyFormat: CurrencyFormat;
  percentFormat: PercentFormat;
}

export interface NumberFormat {
  decimals: number;
  thousandsSeparator: string;
  decimalSeparator: string;
  prefix?: string;
  suffix?: string;
}

export interface CurrencyFormat {
  currency: string;
  symbol: string;
  position: 'before' | 'after';
  decimals: number;
}

export interface PercentFormat {
  decimals: number;
  multiplier: number;
}

export interface InteractionOptions {
  clickable: boolean;
  hoverable: boolean;
  zoomable: boolean;
  pannable: boolean;
  selectable: boolean;
  drillDown: DrillDownConfig[];
}

export interface DrillDownConfig {
  level: number;
  targetWidget?: string;
  targetDashboard?: string;
  parameters: ParameterMapping[];
}

export interface ParameterMapping {
  source: string;
  target: string;
  transformation?: string;
}

export interface AlertConfiguration {
  id: string;
  name: string;
  condition: AlertCondition;
  threshold: AlertThreshold;
  notification: NotificationConfig;
  isActive: boolean;
}

export interface AlertCondition {
  metric: string;
  operator: 'greater_than' | 'less_than' | 'equals' | 'not_equals' | 'change_percent';
  timeframe: string;
  aggregation: AggregationFunction;
}

export interface AlertThreshold {
  value: number;
  severity: 'info' | 'warning' | 'critical';
  hysteresis?: number;
}

export interface NotificationConfig {
  channels: NotificationChannel[];
  recipients: string[];
  message: string;
  frequency: 'immediate' | 'hourly' | 'daily';
}

export type NotificationChannel = 'email' | 'sms' | 'slack' | 'webhook' | 'in_app';

export interface WidgetPosition {
  x: number;
  y: number;
}

export interface WidgetSize {
  width: number;
  height: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
}

export interface DashboardLayout {
  type: 'grid' | 'free' | 'masonry';
  columns: number;
  rowHeight: number;
  margin: [number, number];
  padding: [number, number];
  responsive: ResponsiveBreakpoint[];
}

export interface ResponsiveBreakpoint {
  breakpoint: string;
  columns: number;
  margin: [number, number];
  padding: [number, number];
}

export interface DashboardPermission {
  role: string;
  permissions: ('view' | 'edit' | 'delete' | 'share')[];
  restrictions?: PermissionRestriction[];
}

export interface PermissionRestriction {
  type: 'time' | 'ip' | 'data_filter';
  condition: string;
}

export interface AnalyticsReport {
  id: string;
  name: string;
  description: string;
  type: ReportType;
  category: ReportCategory;
  template: ReportTemplate;
  schedule: ReportSchedule;
  parameters: ReportParameter[];
  recipients: ReportRecipient[];
  format: ReportFormat[];
  status: ReportStatus;
  lastRun?: string;
  nextRun?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export type ReportType = 
  | 'standard'
  | 'custom'
  | 'adhoc'
  | 'scheduled'
  | 'real_time'
  | 'snapshot';

export type ReportCategory = 
  | 'financial'
  | 'operational'
  | 'sales'
  | 'marketing'
  | 'service'
  | 'compliance'
  | 'executive';

export interface ReportTemplate {
  id: string;
  name: string;
  sections: ReportSection[];
  styling: ReportStyling;
  layout: ReportLayout;
}

export interface ReportSection {
  id: string;
  type: 'header' | 'footer' | 'content' | 'chart' | 'table' | 'text' | 'image';
  title?: string;
  content: any;
  configuration: any;
  order: number;
}

export interface ReportStyling {
  theme: string;
  colors: string[];
  fonts: FontConfiguration;
  spacing: SpacingConfiguration;
  branding: BrandingConfiguration;
}

export interface FontConfiguration {
  primary: string;
  secondary: string;
  sizes: Record<string, number>;
  weights: Record<string, number>;
}

export interface SpacingConfiguration {
  margins: Record<string, number>;
  padding: Record<string, number>;
  lineHeight: number;
}

export interface BrandingConfiguration {
  logo?: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  watermark?: string;
}

export interface ReportLayout {
  orientation: 'portrait' | 'landscape';
  pageSize: 'A4' | 'A3' | 'letter' | 'legal' | 'custom';
  margins: MarginConfiguration;
  header: boolean;
  footer: boolean;
}

export interface MarginConfiguration {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface ReportSchedule {
  frequency: ScheduleFrequency;
  time?: string;
  timezone: string;
  daysOfWeek?: number[];
  daysOfMonth?: number[];
  enabled: boolean;
  startDate?: string;
  endDate?: string;
}

export type ScheduleFrequency = 
  | 'once'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'quarterly'
  | 'yearly'
  | 'custom';

export interface ReportParameter {
  name: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'select' | 'multiselect';
  label: string;
  description?: string;
  defaultValue?: any;
  required: boolean;
  options?: ParameterOption[];
  validation?: ParameterValidation;
}

export interface ParameterOption {
  value: any;
  label: string;
  description?: string;
}

export interface ParameterValidation {
  min?: number;
  max?: number;
  pattern?: string;
  customValidator?: string;
}

export interface ReportRecipient {
  type: 'user' | 'role' | 'email' | 'group';
  identifier: string;
  name: string;
  deliveryMethod: 'email' | 'portal' | 'ftp' | 'api';
  preferences: RecipientPreferences;
}

export interface RecipientPreferences {
  format: ReportFormat;
  compression: boolean;
  encryption: boolean;
  notification: boolean;
}

export type ReportFormat = 'pdf' | 'excel' | 'csv' | 'json' | 'html' | 'png' | 'svg';

export type ReportStatus = 
  | 'draft'
  | 'active'
  | 'paused'
  | 'completed'
  | 'failed'
  | 'cancelled';

export interface AnalyticsMetric {
  id: string;
  name: string;
  description: string;
  category: MetricCategory;
  type: MetricType;
  calculation: MetricCalculation;
  unit: string;
  format: string;
  targets: MetricTarget[];
  benchmarks: MetricBenchmark[];
  isActive: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export type MetricCategory = 
  | 'financial'
  | 'operational'
  | 'customer'
  | 'employee'
  | 'quality'
  | 'efficiency'
  | 'growth';

export type MetricType = 
  | 'count'
  | 'percentage'
  | 'ratio'
  | 'average'
  | 'sum'
  | 'rate'
  | 'index'
  | 'score';

export interface MetricCalculation {
  formula: string;
  dependencies: string[];
  aggregation: AggregationFunction;
  timeframe: string;
  filters: FilterCondition[];
}

export interface MetricTarget {
  period: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  value: number;
  operator: 'greater_than' | 'less_than' | 'equals' | 'between';
  startDate: string;
  endDate?: string;
}

export interface MetricBenchmark {
  name: string;
  value: number;
  type: 'industry' | 'competitor' | 'historical' | 'goal';
  source: string;
  date: string;
}

export interface AnalyticsInsight {
  id: string;
  type: InsightType;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  confidence: number; // 0-100
  category: string;
  metrics: string[];
  recommendations: Recommendation[];
  data: any;
  generatedAt: string;
  expiresAt?: string;
  isRead: boolean;
  isArchived: boolean;
}

export type InsightType = 
  | 'anomaly'
  | 'trend'
  | 'correlation'
  | 'forecast'
  | 'opportunity'
  | 'risk'
  | 'performance'
  | 'comparison';

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  effort: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  actions: RecommendedAction[];
  estimatedValue?: number;
  timeframe?: string;
}

export interface RecommendedAction {
  id: string;
  description: string;
  type: 'manual' | 'automated' | 'workflow';
  parameters?: Record<string, any>;
  dependencies?: string[];
}

export interface AnalyticsExport {
  id: string;
  name: string;
  type: 'dashboard' | 'report' | 'dataset' | 'insight';
  sourceId: string;
  format: ExportFormat;
  parameters: ExportParameters;
  status: ExportStatus;
  progress: number;
  fileUrl?: string;
  fileSize?: number;
  createdBy: string;
  createdAt: string;
  expiresAt: string;
}

export type ExportFormat = 'pdf' | 'excel' | 'csv' | 'json' | 'png' | 'svg' | 'pptx';

export interface ExportParameters {
  dateRange?: {
    start: string;
    end: string;
  };
  filters?: FilterCondition[];
  includeCharts: boolean;
  includeData: boolean;
  compression: boolean;
  password?: string;
}

export type ExportStatus = 'queued' | 'processing' | 'completed' | 'failed' | 'cancelled';

export interface AnalyticsAuditLog {
  id: string;
  action: AuditAction;
  entityType: 'dashboard' | 'report' | 'widget' | 'metric' | 'datasource';
  entityId: string;
  userId: string;
  userRole: string;
  timestamp: string;
  details: AuditDetails;
  ipAddress: string;
  userAgent: string;
}

export type AuditAction = 
  | 'view'
  | 'create'
  | 'update'
  | 'delete'
  | 'export'
  | 'share'
  | 'execute'
  | 'schedule';

export interface AuditDetails {
  changes?: Record<string, { old: any; new: any }>;
  parameters?: Record<string, any>;
  duration?: number;
  success: boolean;
  errorMessage?: string;
}

export interface AnalyticsConfiguration {
  general: GeneralConfig;
  performance: PerformanceConfig;
  security: SecurityConfig;
  notifications: NotificationConfig;
  integrations: IntegrationConfig;
}

export interface GeneralConfig {
  defaultTimezone: string;
  defaultCurrency: string;
  defaultDateFormat: string;
  defaultNumberFormat: NumberFormat;
  cacheEnabled: boolean;
  auditEnabled: boolean;
}

export interface PerformanceConfig {
  queryTimeout: number;
  maxConcurrentQueries: number;
  cacheSize: number;
  cacheTTL: number;
  compressionEnabled: boolean;
  lazyLoading: boolean;
}

export interface SecurityConfig {
  encryptionEnabled: boolean;
  accessControlEnabled: boolean;
  auditLogRetention: number; // days
  sessionTimeout: number; // minutes
  ipWhitelist: string[];
  allowedFileTypes: string[];
}

export interface IntegrationConfig {
  enabledConnectors: string[];
  apiRateLimit: number;
  webhookTimeout: number;
  retryAttempts: number;
  backoffStrategy: 'linear' | 'exponential';
}
