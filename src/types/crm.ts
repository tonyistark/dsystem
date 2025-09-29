// Enhanced CRM Types

export interface Customer {
  id: string;
  personalInfo: PersonalInfo;
  contactInfo: ContactInfo;
  preferences: CustomerPreferences;
  household: HouseholdInfo;
  vehicles: CustomerVehicle[];
  interactions: CustomerInteraction[];
  lifecycle: CustomerLifecycle;
  creditProfile: CreditProfile;
  tags: string[];
  customFields: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  lastContactDate?: string;
  assignedTo?: string;
  source: string;
  isActive: boolean;
}

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  middleName?: string;
  dateOfBirth?: string;
  ssn?: string; // Encrypted
  driversLicense?: DriversLicense;
  employment?: EmploymentInfo;
  income?: IncomeInfo;
  demographics?: Demographics;
}

export interface DriversLicense {
  number: string; // Encrypted
  state: string;
  expirationDate: string;
  class: string;
}

export interface EmploymentInfo {
  employerName: string;
  position: string;
  startDate: string;
  employmentType: 'full-time' | 'part-time' | 'contract' | 'self-employed' | 'retired' | 'unemployed';
  monthlyIncome: number;
  yearsAtJob: number;
  previousEmployer?: string;
}

export interface IncomeInfo {
  grossMonthlyIncome: number;
  netMonthlyIncome: number;
  otherIncome: number;
  incomeVerified: boolean;
  verificationDate?: string;
  verificationMethod?: 'paystub' | 'tax_return' | 'bank_statement' | 'employment_letter';
}

export interface Demographics {
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed' | 'separated';
  dependents?: number;
  education?: 'high_school' | 'some_college' | 'bachelors' | 'masters' | 'doctorate';
  militaryService?: boolean;
}

export interface ContactInfo {
  primaryPhone: string;
  secondaryPhone?: string;
  email: string;
  secondaryEmail?: string;
  address: Address;
  mailingAddress?: Address;
  emergencyContact?: EmergencyContact;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  type: 'home' | 'work' | 'mailing' | 'other';
  isPrimary: boolean;
  residenceType?: 'own' | 'rent' | 'family' | 'other';
  yearsAtAddress?: number;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

export interface CustomerPreferences {
  communicationMethod: 'phone' | 'email' | 'text' | 'mail';
  bestTimeToContact: string;
  languagePreference: string;
  marketingOptIn: boolean;
  textOptIn: boolean;
  emailOptIn: boolean;
  vehiclePreferences: VehiclePreferences;
  servicePreferences: ServicePreferences;
  financingPreferences: FinancingPreferences;
}

export interface VehiclePreferences {
  preferredMakes: string[];
  preferredModels: string[];
  bodyStyles: string[];
  fuelTypes: string[];
  transmissionTypes: string[];
  colorPreferences: string[];
  budgetRange: {
    min: number;
    max: number;
  };
  features: string[];
  avoidFeatures: string[];
}

export interface ServicePreferences {
  preferredServiceAdvisor?: string;
  preferredAppointmentTimes: string[];
  serviceReminders: boolean;
  warrantyNotifications: boolean;
  recallNotifications: boolean;
  maintenancePackage?: string;
}

export interface FinancingPreferences {
  preferredLenders: string[];
  maxMonthlyPayment: number;
  preferredTermLength: number;
  downPaymentRange: {
    min: number;
    max: number;
  };
  creditApplicationConsent: boolean;
  preApprovalStatus?: 'none' | 'pending' | 'approved' | 'declined';
}

export interface HouseholdInfo {
  householdId: string;
  relationshipToHead: 'head' | 'spouse' | 'child' | 'parent' | 'sibling' | 'other';
  householdIncome: number;
  householdSize: number;
  members: HouseholdMember[];
}

export interface HouseholdMember {
  customerId: string;
  relationship: string;
  isDecisionMaker: boolean;
  canAuthorize: boolean;
}

export interface CustomerVehicle {
  id: string;
  vin?: string;
  year: number;
  make: string;
  model: string;
  trim?: string;
  mileage?: number;
  color?: string;
  ownership: 'owned' | 'leased' | 'financed' | 'trade-in';
  isPrimary: boolean;
  purchaseDate?: string;
  purchasePrice?: number;
  currentValue?: number;
  lienHolder?: string;
  payoffAmount?: number;
  monthlyPayment?: number;
  warrantyInfo?: WarrantyInfo;
  serviceHistory: ServiceRecord[];
  insuranceInfo?: InsuranceInfo;
}

export interface WarrantyInfo {
  type: 'factory' | 'extended' | 'third-party';
  provider: string;
  startDate: string;
  endDate: string;
  mileageLimit?: number;
  coverage: string[];
  deductible?: number;
}

export interface ServiceRecord {
  id: string;
  date: string;
  mileage: number;
  serviceType: 'maintenance' | 'repair' | 'warranty' | 'recall';
  description: string;
  cost: number;
  serviceAdvisor: string;
  technician: string;
  parts: ServicePart[];
  laborHours: number;
  customerSatisfaction?: number;
  notes?: string;
}

export interface ServicePart {
  partNumber: string;
  description: string;
  quantity: number;
  unitCost: number;
  warranty?: string;
}

export interface InsuranceInfo {
  provider: string;
  policyNumber: string;
  expirationDate: string;
  coverage: InsuranceCoverage;
  deductible: number;
  monthlyPremium: number;
}

export interface InsuranceCoverage {
  liability: number;
  collision: number;
  comprehensive: number;
  uninsuredMotorist: number;
  medicalPayments: number;
}

export interface CustomerInteraction {
  id: string;
  type: InteractionType;
  direction: 'inbound' | 'outbound';
  channel: 'phone' | 'email' | 'text' | 'in-person' | 'web' | 'social';
  subject: string;
  description: string;
  outcome: string;
  followUpRequired: boolean;
  followUpDate?: string;
  assignedTo: string;
  createdBy: string;
  createdAt: string;
  duration?: number; // minutes
  attachments: InteractionAttachment[];
  tags: string[];
  sentiment?: 'positive' | 'neutral' | 'negative';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
}

export type InteractionType = 
  | 'inquiry'
  | 'appointment'
  | 'test_drive'
  | 'quote_request'
  | 'service_appointment'
  | 'complaint'
  | 'compliment'
  | 'follow_up'
  | 'delivery'
  | 'warranty_claim'
  | 'recall_notice'
  | 'marketing'
  | 'referral'
  | 'other';

export interface InteractionAttachment {
  id: string;
  filename: string;
  fileType: string;
  fileSize: number;
  url: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface CustomerLifecycle {
  stage: LifecycleStage;
  stageEntryDate: string;
  previousStage?: LifecycleStage;
  milestones: LifecycleMilestone[];
  score: CustomerScore;
  segments: string[];
  journey: CustomerJourneyStep[];
}

export type LifecycleStage = 
  | 'prospect'
  | 'lead'
  | 'opportunity'
  | 'customer'
  | 'repeat_customer'
  | 'advocate'
  | 'at_risk'
  | 'churned'
  | 'win_back';

export interface LifecycleMilestone {
  id: string;
  name: string;
  achievedDate: string;
  value?: number;
  description?: string;
}

export interface CustomerScore {
  overall: number;
  engagement: number;
  satisfaction: number;
  loyalty: number;
  value: number;
  risk: number;
  lastCalculated: string;
  factors: ScoreFactor[];
}

export interface ScoreFactor {
  name: string;
  weight: number;
  value: number;
  impact: 'positive' | 'negative' | 'neutral';
}

export interface CustomerJourneyStep {
  id: string;
  step: string;
  completedDate?: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'skipped';
  touchpoints: string[];
  duration?: number; // days
  satisfaction?: number;
  notes?: string;
}

export interface CreditProfile {
  creditScore?: number;
  creditTier?: 'prime' | 'near_prime' | 'subprime' | 'deep_subprime';
  creditBureau?: 'experian' | 'equifax' | 'transunion';
  reportDate?: string;
  bankruptcyHistory: boolean;
  foreclosureHistory: boolean;
  autoLoanHistory: AutoLoanHistory[];
  creditInquiries: CreditInquiry[];
  paymentHistory: PaymentHistory;
  debtToIncomeRatio?: number;
  monthlyDebts: MonthlyDebt[];
}

export interface AutoLoanHistory {
  lender: string;
  originalAmount: number;
  currentBalance: number;
  monthlyPayment: number;
  termLength: number;
  interestRate: number;
  paymentHistory: 'excellent' | 'good' | 'fair' | 'poor';
  startDate: string;
  status: 'current' | 'paid_off' | 'defaulted' | 'repossessed';
}

export interface CreditInquiry {
  date: string;
  inquiryType: 'hard' | 'soft';
  creditor: string;
  purpose: string;
}

export interface PaymentHistory {
  onTimePayments: number;
  latePayments: number;
  missedPayments: number;
  averageDaysLate: number;
  recentPaymentTrend: 'improving' | 'stable' | 'declining';
}

export interface MonthlyDebt {
  type: 'credit_card' | 'auto_loan' | 'mortgage' | 'personal_loan' | 'student_loan' | 'other';
  creditor: string;
  balance: number;
  monthlyPayment: number;
  interestRate?: number;
}

export interface Opportunity {
  id: string;
  customerId: string;
  type: OpportunityType;
  stage: OpportunityStage;
  source: string;
  description: string;
  estimatedValue: number;
  probability: number;
  expectedCloseDate: string;
  actualCloseDate?: string;
  assignedTo: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  activities: OpportunityActivity[];
  products: OpportunityProduct[];
  competitors: Competitor[];
  lostReason?: string;
  tags: string[];
  customFields: Record<string, any>;
}

export type OpportunityType = 
  | 'vehicle_sale'
  | 'trade_in'
  | 'financing'
  | 'insurance'
  | 'warranty'
  | 'service_contract'
  | 'accessories'
  | 'service'
  | 'parts'
  | 'lease'
  | 'refinance';

export type OpportunityStage = 
  | 'prospecting'
  | 'qualification'
  | 'needs_analysis'
  | 'proposal'
  | 'negotiation'
  | 'closed_won'
  | 'closed_lost'
  | 'on_hold';

export interface OpportunityActivity {
  id: string;
  type: 'call' | 'email' | 'meeting' | 'demo' | 'proposal' | 'follow_up' | 'other';
  subject: string;
  description: string;
  scheduledDate?: string;
  completedDate?: string;
  duration?: number;
  outcome?: string;
  nextAction?: string;
  assignedTo: string;
  createdBy: string;
  createdAt: string;
}

export interface OpportunityProduct {
  productId: string;
  productType: 'vehicle' | 'service' | 'accessory' | 'warranty' | 'insurance';
  name: string;
  quantity: number;
  unitPrice: number;
  discount?: number;
  totalPrice: number;
  notes?: string;
}

export interface Competitor {
  name: string;
  strengths: string[];
  weaknesses: string[];
  pricing?: number;
  probability: number;
  notes?: string;
}

export interface Campaign {
  id: string;
  name: string;
  type: CampaignType;
  status: CampaignStatus;
  channel: CampaignChannel[];
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  targetAudience: TargetAudience;
  content: CampaignContent;
  metrics: CampaignMetrics;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export type CampaignType = 
  | 'email'
  | 'sms'
  | 'direct_mail'
  | 'social_media'
  | 'digital_ads'
  | 'event'
  | 'referral'
  | 'loyalty'
  | 'retention'
  | 'win_back';

export type CampaignStatus = 
  | 'draft'
  | 'scheduled'
  | 'active'
  | 'paused'
  | 'completed'
  | 'cancelled';

export type CampaignChannel = 
  | 'email'
  | 'sms'
  | 'phone'
  | 'direct_mail'
  | 'facebook'
  | 'instagram'
  | 'google_ads'
  | 'website'
  | 'in_store';

export interface TargetAudience {
  segments: string[];
  criteria: AudienceCriteria;
  size: number;
  exclusions?: string[];
}

export interface AudienceCriteria {
  demographics?: {
    ageRange?: { min: number; max: number };
    gender?: string[];
    income?: { min: number; max: number };
    location?: string[];
  };
  behavioral?: {
    purchaseHistory?: string[];
    serviceHistory?: string[];
    engagementLevel?: string[];
    lifecycleStage?: LifecycleStage[];
  };
  preferences?: {
    vehicleTypes?: string[];
    communicationChannels?: string[];
    brands?: string[];
  };
}

export interface CampaignContent {
  subject?: string;
  message: string;
  callToAction: string;
  images?: string[];
  attachments?: string[];
  personalization: PersonalizationField[];
}

export interface PersonalizationField {
  field: string;
  defaultValue: string;
  required: boolean;
}

export interface CampaignMetrics {
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
  converted: number;
  unsubscribed: number;
  bounced: number;
  revenue: number;
  cost: number;
  roi: number;
  engagementRate: number;
  conversionRate: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'overdue';
  assignedTo: string;
  createdBy: string;
  dueDate: string;
  completedDate?: string;
  estimatedDuration?: number; // minutes
  actualDuration?: number; // minutes
  relatedEntity?: {
    type: 'customer' | 'opportunity' | 'vehicle' | 'campaign';
    id: string;
  };
  tags: string[];
  attachments: TaskAttachment[];
  comments: TaskComment[];
  createdAt: string;
  updatedAt: string;
}

export type TaskType = 
  | 'call'
  | 'email'
  | 'meeting'
  | 'follow_up'
  | 'demo'
  | 'proposal'
  | 'paperwork'
  | 'delivery'
  | 'service'
  | 'inspection'
  | 'research'
  | 'other';

export interface TaskAttachment {
  id: string;
  filename: string;
  fileType: string;
  fileSize: number;
  url: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface TaskComment {
  id: string;
  comment: string;
  createdBy: string;
  createdAt: string;
}

export interface CRMReport {
  id: string;
  name: string;
  type: ReportType;
  description: string;
  parameters: ReportParameter[];
  schedule?: ReportSchedule;
  recipients: string[];
  format: 'pdf' | 'excel' | 'csv' | 'dashboard';
  createdBy: string;
  createdAt: string;
  lastRun?: string;
  nextRun?: string;
}

export type ReportType = 
  | 'customer_summary'
  | 'sales_pipeline'
  | 'activity_report'
  | 'campaign_performance'
  | 'customer_satisfaction'
  | 'lead_conversion'
  | 'revenue_analysis'
  | 'customer_lifecycle'
  | 'retention_analysis'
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
