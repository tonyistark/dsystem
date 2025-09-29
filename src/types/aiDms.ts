// AI DMS Dashboard Types
export interface CustomerInfo {
  firstName: string;
  lastName: string;
  middleInitial?: string;
  dateOfBirth: string;
  ssn: string; // encrypted in real implementation
  driversLicense: {
    number: string;
    state: string;
    expirationDate: string;
  };
}

export interface ContactInfo {
  primaryPhone: string;
  secondaryPhone?: string;
  email: string;
  address: {
    street1: string;
    street2?: string;
    city: string;
    state: string;
    zipCode: string;
  };
}

export interface CreditProfile {
  score?: number;
  scoreProvider?: string;
  pullDate?: string;
  status: 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'No Credit' | 'Unknown';
  bureau?: 'Experian' | 'Equifax' | 'TransUnion' | 'All';
  creditAlerts: string[];
}

export interface DealSummary {
  grossProfit: number;
  commission: {
    amount: number;
    percentage: number;
    salesperson: string;
  };
  dealType: 'Cash' | 'Finance' | 'Lease';
  status: 'New' | 'In Progress' | 'Pending' | 'Approved' | 'Delivered';
}

export interface CustomerIntake {
  customerInfo: CustomerInfo;
  contactInfo: ContactInfo;
  creditProfile: CreditProfile;
  dealSummary: DealSummary;
}

export interface VehicleSelection {
  selectedVehicle?: {
    stockNumber: string;
    vin: string;
    year: number;
    make: string;
    model: string;
    trim: string;
    mileage: number;
    condition: 'New' | 'Used' | 'Certified';
    color: {
      exterior: string;
      interior: string;
    };
    pricing: {
      msrp: number;
      invoicePrice: number;
      askingPrice: number;
      salePrice: number;
      holdback: number;
    };
    location: {
      lot: string;
      row: string;
      spot: string;
    };
  };
  connectedSystems: {
    inventorySource: string;
    pricingSource: string;
    marketplaceIntegrations: Array<{
      appId: string;
      appName: string;
      dataSync: boolean;
      lastSyncTime: string;
    }>;
  };
  vehicleHistory?: {
    carfaxReport?: string;
    autoCheckReport?: string;
    serviceHistory: string[];
    previousOwners: number;
  };
}

export interface TradeAppraisal {
  tradeVehicle?: {
    vin: string;
    year: number;
    make: string;
    model: string;
    trim: string;
    mileage: number;
    condition: 'Excellent' | 'Good' | 'Fair' | 'Poor';
    appraisalValue: {
      roughTrade: number;
      averageTrade: number;
      cleanTrade: number;
      actualCashValue: number;
      offeredValue: number;
    };
    payoffInfo: {
      hasPayoff: boolean;
      lender?: string;
      payoffAmount?: number;
      perDiem?: number;
      goodThroughDate?: string;
    };
  };
  appraisalTools: {
    kbbValue?: number;
    nada?: number;
    blackBook?: number;
    manheimMMR?: number;
    customAdjustments: Array<{
      reason: string;
      amount: number;
    }>;
  };
  photos: {
    exterior: string[];
    interior: string[];
    damage: Array<{
      photo: string;
      description: string;
      estimatedCost: number;
    }>;
  };
}

export interface Financing {
  calculator: {
    vehiclePrice: number;
    tradeValue: number;
    tradePayoff: number;
    downPayment: number;
    apr: number;
    termMonths: number;
    taxRate: number;
    fees: Array<{
      name: string;
      amount: number;
    }>;
  };
  loanSummary: {
    amountFinanced: number;
    monthlyPayment: number;
    totalInterest: number;
    totalPayments: number;
    paymentSchedule: any[];
    balloonPayment?: number;
    residualValue?: number;
  };
  lenderOptions: Array<{
    lenderName: string;
    apr: number;
    termMonths: number;
    monthlyPayment: number;
    approval: 'Approved' | 'Conditionally Approved' | 'Pending' | 'Declined';
    stipulations: string[];
    dealerReserve: number;
  }>;
  leaseOptions?: {
    enabled: boolean;
    moneyFactor: number;
    residualPercentage: number;
    monthlyPayment: number;
    dueAtSigning: number;
  };
}

export interface FniProducts {
  platform: {
    type: 'Baseline' | 'Marketplace';
    provider: string;
    appId: string;
    integrationStatus: boolean;
  };
  availableProducts: Array<{
    productId: string;
    productName: string;
    provider: string;
    category: 'Warranty' | 'GAP' | 'Maintenance' | 'Protection' | 'Other';
    cost: number;
    retailPrice: number;
    selected: boolean;
    term: number;
    deductible: number;
    coverage: string;
  }>;
  selectedProducts: Array<{
    productId: string;
    price: number;
    profit: number;
    monthlyImpact: number;
  }>;
  menuPresentation: {
    template: 'Standard' | 'Custom';
    columns: string[];
    totalMonthlyPayment: number;
    totalProductProfit: number;
  };
  complianceChecks: {
    maxMarkup: number;
    paymentPacking: boolean;
    disclosures: string[];
  };
}

export interface DealStructure {
  finalNumbers: {
    vehiclePrice: number;
    tradeValue: number;
    downPayment: number;
    netTradeValue: number;
    taxAmount: number;
    totalFees: number;
    fiProducts: number;
    rebates?: number;
    totalAmount: number;
    financedAmount: number;
    backendProducts: number;
    totalFinanced: number;
    monthlyPayment: number;
  };
  profitBreakdown: any;
  approvalWorkflow: {
    status: string;
    currentStep: number;
    approvers: any[];
    backEndGross: number;
    totalGross: number;
    holdback: number;
    pack: number;
    netProfit: number;
    commissions: Array<{
      person: string;
      amount: number;
      percentage: number;
    }>;
  };
  approvals: {
    salesManager: {
      approved: boolean;
      timestamp?: string;
      notes?: string;
    };
    financeManager: {
      approved: boolean;
      timestamp?: string;
      notes?: string;
    };
    generalManager: {
      approved: boolean;
      timestamp?: string;
      notes?: string;
    };
  };
}

export interface Documentation {
  requiredDocuments: Array<{
    documentType: string;
    documentName: string;
    status: 'Not Started' | 'In Progress' | 'Completed' | 'Signed';
    template: string;
    generatedUrl?: string;
    signedUrl?: string;
  }>;
  eSignature: {
    provider: string;
    sessionId?: string;
    signers: Array<{
      name: string;
      email: string;
      role: string;
      signatureStatus: 'Pending' | 'Signed' | 'Declined';
    }>;
    completionStatus: number;
  };
  compliance: {
    redFlagsChecks: string[];
    ofacCheck: boolean;
    identityVerification: boolean;
    safeguardsCompliance: boolean;
  };
}

export interface FundingDelivery {
  fundingStatus: {
    lender: string;
    contractNumber?: string;
    fundingAmount: number;
    status: 'Pending' | 'In Transit' | 'Funded' | 'Rejected';
    fundedDate?: string;
    estimatedFundingDate?: string;
    stipulations: Array<{
      requirement: string;
      status: 'Outstanding' | 'Received' | 'Waived';
    }>;
  };
  delivery: {
    scheduledDate?: string;
    actualDate?: string;
    deliveryType: 'Customer Pickup' | 'Dealer Delivery' | 'Shipped';
    location: string;
    deliverySpecialist: string;
    customerSatisfaction: {
      surveysSent: boolean;
      csiScore?: number;
    };
  };
  vehiclePrep: {
    inspectionComplete: boolean;
    detailComplete: boolean;
    fuelLevel: number;
    accessories: Array<{
      item: string;
      installed: boolean;
    }>;
    temporaryTags: {
      issued: boolean;
      number?: string;
      expirationDate?: string;
    };
  };
  postDelivery: {
    titleWork: {
      status: 'Pending' | 'Sent to DMV' | 'Received' | 'Delivered';
      trackingNumber?: string;
    };
    tradePayoff: {
      status: 'Pending' | 'Sent' | 'Confirmed';
      checkNumber?: string;
      payoffDate?: string;
    };
    commissionsPaid: boolean;
    dealPosted: boolean;
    followUpScheduled?: string;
  };
}

// Complete form data structure
export interface AiDmsFormData {
  customerIntake?: CustomerIntake;
  vehicleSelection?: VehicleSelection;
  tradeAppraisal?: TradeAppraisal;
  financing?: Financing;
  fniProducts?: FniProducts;
  dealStructure?: DealStructure;
  documentation?: Documentation;
  fundingDelivery?: FundingDelivery;
}
