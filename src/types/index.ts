// Application Types
export interface Applicant {
  id: string;
  firstName: string;
  lastName: string;
  ssn?: string; // encrypted
  dateOfBirth: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  employment: {
    employerName: string;
    monthlyIncome: number;
    employmentDurationMonths: number;
    position?: string;
  };
}

export interface Vehicle {
  id: string;
  vin: string;
  year: number;
  make: string;
  model: string;
  mileage: number;
  bookValue?: number;
  type: 'new' | 'used';
}

export interface Application {
  id: string;
  dealershipId: string;
  applicant: Applicant;
  coApplicant?: Applicant;
  vehicle?: Vehicle;
  status: ApplicationStatus;
  dealStructure?: DealStructure;
  decision?: CreditDecision;
  createdAt: string;
  updatedAt: string;
  submittedBy: string;
}

export type ApplicationStatus = 
  | 'draft'
  | 'submitted'
  | 'in_review'
  | 'approved'
  | 'conditionally_approved'
  | 'declined'
  | 'withdrawn'
  | 'funded'
  | 'cancelled';

export interface DealStructure {
  vehiclePrice: number;
  tradeInValue: number;
  tradeInPayoff: number;
  downPayment: number;
  rebates: number;
  fees: {
    documentation: number;
    registration: number;
    title: number;
  };
  taxes: {
    salesTaxRate: number;
    countyTaxRate: number;
  };
  financing: {
    amountFinanced: number;
    apr: number;
    termMonths: number;
    monthlyPayment: number;
  };
  products: FIProduct[];
}

export interface FIProduct {
  id: string;
  name: string;
  price: number;
  financeable: boolean;
}

export interface CreditDecision {
  id: string;
  applicationId: string;
  decision: 'APPROVED' | 'DECLINED' | 'CONDITIONAL';
  timestamp: string;
  creditTier?: 'A' | 'B' | 'C' | 'D' | 'E';
  approvedAmount?: number;
  approvedTerms?: number[];
  interestRates?: Record<string, number>;
  stipulations?: Stipulation[];
  declineReasons?: string[];
  bureauData?: {
    creditScore: number;
    bureau: string;
    pullDate: string;
  };
}

export interface Stipulation {
  type: string;
  description: string;
  required: boolean;
  cleared?: boolean;
}

// User & Dealership Types
export interface User {
  id: string;
  dealershipId: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  permissions: UserPermissions;
  preferences: UserPreferences;
  active: boolean;
  createdAt: string;
  lastLogin?: string;
}

export type UserRole = 
  | 'dealer_principal'
  | 'finance_manager'
  | 'sales_representative'
  | 'administrator';

export interface UserPermissions {
  canSubmitApplications: boolean;
  canApproveContracts: boolean;
  canViewReports: boolean;
  canManageUsers: boolean;
  maxApprovalAmount?: number;
}

export interface UserPreferences {
  defaultView: string;
  notificationSettings: {
    email: boolean;
    sms: boolean;
    inApp: boolean;
  };
  language: string;
  timezone: string;
  theme?: 'light' | 'dark';
}

export interface Dealership {
  id: string;
  legalName: string;
  dbaName?: string;
  taxId?: string; // encrypted
  dealerLicense: string;
  phone: string;
  website?: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  settings: DealershipSettings;
  active: boolean;
  createdAt: string;
}

export interface DealershipSettings {
  autoDecisionEnabled: boolean;
  maxAdvanceAmount: number;
  reservePercentage: number;
  fundingMethod: 'ACH' | 'Wire';
  requireStipulationClearing: boolean;
}

// Dashboard Types
export interface DashboardMetrics {
  applicationsToday: number;
  applicationsTrend: number; // percentage change
  approvalRate: number;
  approvalRateTrend: number;
  fundingPipeline: {
    pending: number;
    funded: number;
  };
  averageTimeToFund: number; // hours
  topSalespeople: SalespersonMetrics[];
}

export interface SalespersonMetrics {
  id: string;
  name: string;
  applications: number;
  approvals: number;
  fundedAmount: number;
  approvalRate: number;
}

// Document Types
export interface Document {
  id: string;
  applicationId: string;
  type: DocumentType;
  fileName: string;
  fileSize: number;
  mimeType: string;
  uploadedBy: string;
  uploadedAt: string;
  ocrProcessed?: boolean;
  extractedData?: Record<string, any>;
  path?: string; // local file path
}

export type DocumentType = 
  | 'proof_of_income'
  | 'proof_of_residence'
  | 'driver_license'
  | 'insurance'
  | 'trade_payoff'
  | 'contract'
  | 'other';

// Contract Types
export interface Contract {
  id: string;
  applicationId: string;
  templateId: string;
  status: 'draft' | 'pending_signature' | 'signed' | 'funded';
  generatedAt: string;
  signedAt?: string;
  fundedAt?: string;
  documentPath?: string;
  signatures: Signature[];
}

export interface Signature {
  party: 'buyer' | 'co_buyer' | 'dealer_representative';
  name: string;
  signedAt?: string;
  ipAddress?: string;
}
