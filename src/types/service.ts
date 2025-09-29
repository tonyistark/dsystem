// Service Department Integration Types

export interface ServiceAppointment {
  id: string;
  customerId: string;
  vehicleId: string;
  appointmentNumber: string;
  type: ServiceType;
  status: AppointmentStatus;
  priority: ServicePriority;
  scheduledDate: string;
  scheduledTime: string;
  estimatedDuration: number; // minutes
  actualStartTime?: string;
  actualEndTime?: string;
  serviceAdvisor: ServiceAdvisor;
  technician?: ServiceTechnician;
  services: ServiceItem[];
  parts: ServicePart[];
  labor: LaborItem[];
  estimates: ServiceEstimate[];
  workOrders: WorkOrder[];
  inspections: VehicleInspection[];
  customerNotes: string;
  internalNotes: string;
  photos: ServicePhoto[];
  documents: ServiceDocument[];
  communication: ServiceCommunication[];
  warranty: WarrantyInfo;
  payment: PaymentInfo;
  feedback: CustomerFeedback;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export type ServiceType = 
  | 'maintenance'
  | 'repair'
  | 'inspection'
  | 'warranty'
  | 'recall'
  | 'diagnostic'
  | 'bodywork'
  | 'detailing'
  | 'tire_service'
  | 'oil_change'
  | 'brake_service'
  | 'transmission'
  | 'engine'
  | 'electrical'
  | 'air_conditioning'
  | 'alignment'
  | 'other';

export type AppointmentStatus = 
  | 'scheduled'
  | 'confirmed'
  | 'checked_in'
  | 'in_progress'
  | 'waiting_parts'
  | 'waiting_approval'
  | 'completed'
  | 'picked_up'
  | 'cancelled'
  | 'no_show';

export type ServicePriority = 
  | 'routine'
  | 'normal'
  | 'urgent'
  | 'emergency'
  | 'safety_critical';

export interface ServiceAdvisor {
  id: string;
  name: string;
  email: string;
  phone: string;
  certifications: string[];
  specialties: ServiceType[];
  rating: number;
  totalAppointments: number;
  activeAppointments: number;
  isActive: boolean;
}

export interface ServiceTechnician {
  id: string;
  name: string;
  employeeId: string;
  certifications: TechnicianCertification[];
  specialties: ServiceType[];
  skillLevel: 'apprentice' | 'journeyman' | 'master' | 'specialist';
  hourlyRate: number;
  efficiency: number; // percentage
  qualityScore: number;
  currentWorkload: number; // hours
  maxWorkload: number; // hours per day
  schedule: TechnicianSchedule[];
  tools: AssignedTool[];
  isActive: boolean;
}

export interface TechnicianCertification {
  name: string;
  issuer: string;
  number: string;
  issueDate: string;
  expirationDate: string;
  isActive: boolean;
}

export interface TechnicianSchedule {
  date: string;
  startTime: string;
  endTime: string;
  breakTimes: BreakTime[];
  isAvailable: boolean;
  reason?: string;
}

export interface BreakTime {
  startTime: string;
  endTime: string;
  type: 'lunch' | 'break' | 'meeting' | 'training';
}

export interface AssignedTool {
  toolId: string;
  name: string;
  type: string;
  assignedDate: string;
  condition: 'excellent' | 'good' | 'fair' | 'needs_repair';
  lastCalibration?: string;
  nextCalibration?: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  name: string;
  description: string;
  category: ServiceCategory;
  laborTime: number; // hours
  skillLevel: string;
  price: number;
  isWarranty: boolean;
  warrantyPeriod?: number; // months
  notes?: string;
}

export type ServiceCategory = 
  | 'engine'
  | 'transmission'
  | 'brakes'
  | 'suspension'
  | 'electrical'
  | 'hvac'
  | 'body'
  | 'interior'
  | 'tires'
  | 'fluids'
  | 'filters'
  | 'belts_hoses'
  | 'diagnostic'
  | 'inspection'
  | 'other';

export interface ServicePart {
  id: string;
  partNumber: string;
  name: string;
  description: string;
  manufacturer: string;
  category: PartCategory;
  quantity: number;
  unitCost: number;
  totalCost: number;
  markup: number;
  listPrice: number;
  availability: PartAvailability;
  location: string;
  supplier: PartSupplier;
  warranty: PartWarranty;
  isOEM: boolean;
  alternatives: AlternativePart[];
  images: string[];
  specifications: PartSpecification[];
}

export type PartCategory = 
  | 'engine'
  | 'transmission'
  | 'brakes'
  | 'suspension'
  | 'electrical'
  | 'body'
  | 'interior'
  | 'fluids'
  | 'filters'
  | 'belts'
  | 'hoses'
  | 'tires'
  | 'batteries'
  | 'lights'
  | 'wipers'
  | 'other';

export interface PartAvailability {
  inStock: number;
  onOrder: number;
  backOrdered: number;
  expectedDate?: string;
  leadTime: number; // days
}

export interface PartSupplier {
  id: string;
  name: string;
  contact: string;
  phone: string;
  email: string;
  deliveryTime: number; // days
  minimumOrder: number;
  discountTier: string;
}

export interface PartWarranty {
  period: number; // months
  mileage?: number;
  type: 'parts_only' | 'parts_and_labor' | 'limited';
  conditions: string[];
}

export interface AlternativePart {
  partNumber: string;
  name: string;
  manufacturer: string;
  price: number;
  quality: 'OEM' | 'OEM_equivalent' | 'aftermarket_premium' | 'aftermarket_standard';
  availability: PartAvailability;
}

export interface PartSpecification {
  name: string;
  value: string;
  unit?: string;
}

export interface LaborItem {
  id: string;
  operation: string;
  description: string;
  technicianId: string;
  estimatedTime: number; // hours
  actualTime?: number; // hours
  rate: number; // per hour
  totalCost: number;
  status: 'pending' | 'in_progress' | 'completed' | 'on_hold';
  startTime?: string;
  endTime?: string;
  notes?: string;
}

export interface ServiceEstimate {
  id: string;
  version: number;
  type: 'preliminary' | 'detailed' | 'final';
  status: 'draft' | 'pending_approval' | 'approved' | 'declined' | 'expired';
  services: ServiceItem[];
  parts: ServicePart[];
  labor: LaborItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  validUntil: string;
  approvedBy?: string;
  approvedAt?: string;
  declinedReason?: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkOrder {
  id: string;
  number: string;
  appointmentId: string;
  status: WorkOrderStatus;
  priority: ServicePriority;
  assignedTechnician: string;
  estimatedCompletion: string;
  actualCompletion?: string;
  operations: WorkOrderOperation[];
  qualityChecks: QualityCheck[];
  timeTracking: TimeEntry[];
  notes: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export type WorkOrderStatus = 
  | 'created'
  | 'assigned'
  | 'in_progress'
  | 'waiting_parts'
  | 'waiting_approval'
  | 'quality_check'
  | 'completed'
  | 'on_hold'
  | 'cancelled';

export interface WorkOrderOperation {
  id: string;
  serviceItemId: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'skipped';
  technicianId: string;
  estimatedTime: number;
  actualTime?: number;
  startTime?: string;
  endTime?: string;
  notes?: string;
  photos: string[];
}

export interface QualityCheck {
  id: string;
  checklistId: string;
  performedBy: string;
  performedAt: string;
  items: QualityCheckItem[];
  overallScore: number;
  passed: boolean;
  notes?: string;
}

export interface QualityCheckItem {
  id: string;
  description: string;
  category: string;
  required: boolean;
  status: 'pass' | 'fail' | 'not_applicable';
  notes?: string;
  photos?: string[];
}

export interface TimeEntry {
  id: string;
  technicianId: string;
  startTime: string;
  endTime?: string;
  duration?: number; // minutes
  activity: 'diagnostic' | 'repair' | 'inspection' | 'waiting' | 'break';
  notes?: string;
}

export interface VehicleInspection {
  id: string;
  type: InspectionType;
  performedBy: string;
  performedAt: string;
  mileage: number;
  items: InspectionItem[];
  recommendations: ServiceRecommendation[];
  photos: ServicePhoto[];
  overallCondition: 'excellent' | 'good' | 'fair' | 'poor' | 'critical';
  nextInspectionDue?: string;
  nextInspectionMileage?: number;
}

export type InspectionType = 
  | 'multi_point'
  | 'safety'
  | 'emissions'
  | 'pre_delivery'
  | 'warranty'
  | 'recall'
  | 'diagnostic'
  | 'annual'
  | 'custom';

export interface InspectionItem {
  id: string;
  category: string;
  component: string;
  condition: 'good' | 'fair' | 'needs_attention' | 'replace_soon' | 'replace_now';
  measurement?: string;
  specification?: string;
  notes?: string;
  photos?: string[];
}

export interface ServiceRecommendation {
  id: string;
  type: 'immediate' | 'soon' | 'future' | 'monitor';
  priority: ServicePriority;
  service: string;
  description: string;
  estimatedCost: number;
  dueBy?: string;
  dueMileage?: number;
  reason: string;
  benefits: string[];
  consequences: string[];
}

export interface ServicePhoto {
  id: string;
  filename: string;
  url: string;
  thumbnail: string;
  category: 'before' | 'during' | 'after' | 'damage' | 'repair' | 'inspection' | 'other';
  description?: string;
  timestamp: string;
  takenBy: string;
  location?: string;
}

export interface ServiceDocument {
  id: string;
  type: DocumentType;
  filename: string;
  url: string;
  description?: string;
  uploadedBy: string;
  uploadedAt: string;
  isCustomerVisible: boolean;
}

export type DocumentType = 
  | 'estimate'
  | 'invoice'
  | 'work_order'
  | 'inspection_report'
  | 'warranty_claim'
  | 'recall_notice'
  | 'customer_authorization'
  | 'parts_receipt'
  | 'diagnostic_report'
  | 'photo'
  | 'other';

export interface ServiceCommunication {
  id: string;
  type: 'sms' | 'email' | 'phone' | 'in_person' | 'app_notification';
  direction: 'inbound' | 'outbound';
  subject?: string;
  message: string;
  sentBy: string;
  sentAt: string;
  deliveredAt?: string;
  readAt?: string;
  response?: string;
  responseAt?: string;
  status: 'sent' | 'delivered' | 'read' | 'responded' | 'failed';
}

export interface WarrantyInfo {
  isWarrantyWork: boolean;
  warrantyType?: 'manufacturer' | 'extended' | 'powertrain' | 'emissions' | 'dealer';
  claimNumber?: string;
  authorizationNumber?: string;
  coverageAmount?: number;
  deductible?: number;
  approvedBy?: string;
  approvedAt?: string;
  expirationDate?: string;
}

export interface PaymentInfo {
  method: PaymentMethod;
  status: PaymentStatus;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paidAmount: number;
  balanceDue: number;
  transactions: PaymentTransaction[];
  insuranceClaim?: InsuranceClaim;
}

export type PaymentMethod = 
  | 'cash'
  | 'credit_card'
  | 'debit_card'
  | 'check'
  | 'financing'
  | 'insurance'
  | 'warranty'
  | 'fleet_account'
  | 'other';

export type PaymentStatus = 
  | 'pending'
  | 'partial'
  | 'paid'
  | 'refunded'
  | 'disputed'
  | 'written_off';

export interface PaymentTransaction {
  id: string;
  type: 'payment' | 'refund' | 'adjustment';
  method: PaymentMethod;
  amount: number;
  reference: string;
  processedAt: string;
  processedBy: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  notes?: string;
}

export interface InsuranceClaim {
  claimNumber: string;
  insuranceCompany: string;
  adjusterName: string;
  adjusterPhone: string;
  deductible: number;
  approvedAmount: number;
  status: 'pending' | 'approved' | 'denied' | 'paid';
  notes?: string;
}

export interface CustomerFeedback {
  rating: number; // 1-5
  categories: FeedbackCategory[];
  comments?: string;
  wouldRecommend: boolean;
  submittedAt?: string;
  followUpRequired: boolean;
  followUpNotes?: string;
}

export interface FeedbackCategory {
  category: 'service_quality' | 'timeliness' | 'communication' | 'pricing' | 'facility' | 'staff';
  rating: number; // 1-5
  comments?: string;
}

export interface ServiceBay {
  id: string;
  number: string;
  name: string;
  type: BayType;
  status: BayStatus;
  capabilities: BayCapability[];
  equipment: BayEquipment[];
  currentAppointment?: string;
  schedule: BaySchedule[];
  maintenanceSchedule: MaintenanceSchedule[];
  isActive: boolean;
}

export type BayType = 
  | 'general'
  | 'quick_service'
  | 'diagnostic'
  | 'alignment'
  | 'tire'
  | 'bodywork'
  | 'detail'
  | 'inspection'
  | 'heavy_duty';

export type BayStatus = 
  | 'available'
  | 'occupied'
  | 'reserved'
  | 'maintenance'
  | 'out_of_order';

export interface BayCapability {
  type: string;
  description: string;
  maxWeight?: number;
  maxHeight?: number;
  specialFeatures: string[];
}

export interface BayEquipment {
  id: string;
  name: string;
  type: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
  installDate: string;
  lastMaintenance?: string;
  nextMaintenance?: string;
  status: 'operational' | 'maintenance' | 'repair' | 'out_of_service';
  calibrationDue?: string;
}

export interface BaySchedule {
  date: string;
  timeSlots: TimeSlot[];
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
  appointmentId?: string;
  status: 'available' | 'booked' | 'blocked';
  blockReason?: string;
}

export interface MaintenanceSchedule {
  id: string;
  type: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annual' | 'as_needed';
  description: string;
  lastPerformed?: string;
  nextDue: string;
  estimatedDuration: number; // minutes
  assignedTo?: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export interface ServicePackage {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  services: ServiceItem[];
  parts: ServicePart[];
  totalPrice: number;
  discountAmount: number;
  finalPrice: number;
  estimatedDuration: number; // minutes
  vehicleTypes: string[];
  mileageIntervals: number[];
  timeIntervals: number[]; // months
  isActive: boolean;
  promotionalOffer?: PromotionalOffer;
}

export interface PromotionalOffer {
  id: string;
  name: string;
  description: string;
  discountType: 'percentage' | 'fixed_amount' | 'buy_one_get_one';
  discountValue: number;
  startDate: string;
  endDate: string;
  conditions: string[];
  maxUses?: number;
  currentUses: number;
  isActive: boolean;
}

export interface ServiceMetrics {
  period: {
    start: string;
    end: string;
  };
  appointments: {
    total: number;
    completed: number;
    cancelled: number;
    noShows: number;
    completionRate: number;
    averageDuration: number;
  };
  revenue: {
    total: number;
    labor: number;
    parts: number;
    averageTicket: number;
    growth: number;
  };
  efficiency: {
    bayUtilization: number;
    technicianEfficiency: number;
    firstTimeFixRate: number;
    comebackRate: number;
    onTimeCompletion: number;
  };
  customer: {
    satisfaction: number;
    retention: number;
    referrals: number;
    complaints: number;
  };
  inventory: {
    turnover: number;
    stockouts: number;
    obsoleteInventory: number;
    averageAge: number;
  };
}

export interface ServiceAlert {
  id: string;
  type: AlertType;
  severity: 'info' | 'warning' | 'error' | 'critical';
  title: string;
  message: string;
  source: string;
  timestamp: string;
  acknowledged: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  resolved: boolean;
  resolvedBy?: string;
  resolvedAt?: string;
  actions: AlertAction[];
}

export type AlertType = 
  | 'appointment_overdue'
  | 'parts_shortage'
  | 'equipment_maintenance'
  | 'quality_issue'
  | 'customer_complaint'
  | 'warranty_expiration'
  | 'technician_certification'
  | 'bay_availability'
  | 'payment_overdue'
  | 'recall_notice'
  | 'system_error';

export interface AlertAction {
  id: string;
  label: string;
  action: string;
  parameters?: Record<string, any>;
  requiresConfirmation: boolean;
}

export interface ServiceReport {
  id: string;
  name: string;
  type: ReportType;
  description: string;
  parameters: ReportParameter[];
  schedule?: ReportSchedule;
  recipients: string[];
  format: 'pdf' | 'excel' | 'csv' | 'dashboard';
  data?: any;
  generatedAt?: string;
  generatedBy?: string;
}

export type ReportType = 
  | 'daily_summary'
  | 'weekly_performance'
  | 'monthly_metrics'
  | 'technician_productivity'
  | 'customer_satisfaction'
  | 'parts_usage'
  | 'bay_utilization'
  | 'revenue_analysis'
  | 'warranty_claims'
  | 'comeback_analysis'
  | 'custom';

export interface ReportParameter {
  name: string;
  type: 'date' | 'number' | 'text' | 'select' | 'multiselect';
  value: any;
  required: boolean;
  options?: string[];
}

export interface ReportSchedule {
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  time: string;
  timezone: string;
  enabled: boolean;
}
