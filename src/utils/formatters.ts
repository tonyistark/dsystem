export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatCurrencyWithCents = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${value.toFixed(decimals)}%`;
};

export const formatDate = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(d);
};

export const formatDateTime = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
};

export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
};

export const formatSSN = (ssn: string, mask: boolean = true): string => {
  const cleaned = ssn.replace(/\D/g, '');
  if (cleaned.length !== 9) return ssn;
  
  if (mask) {
    return `XXX-XX-${cleaned.slice(5)}`;
  } else {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 5)}-${cleaned.slice(5)}`;
  }
};

export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('en-US').format(value);
};

export const formatCompactNumber = (value: number): string => {
  const formatter = new Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
  });
  return formatter.format(value);
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

export const formatVIN = (vin: string): string => {
  return vin.toUpperCase();
};

export const formatApplicationStatus = (status: string): string => {
  const statusMap: Record<string, string> = {
    'draft': 'Draft',
    'submitted': 'Submitted',
    'in_review': 'In Review',
    'approved': 'Approved',
    'conditionally_approved': 'Conditionally Approved',
    'declined': 'Declined',
    'withdrawn': 'Withdrawn',
    'funded': 'Funded',
    'cancelled': 'Cancelled',
  };
  return statusMap[status] || status;
};

export const getStatusColor = (status: string): 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info' => {
  const colorMap: Record<string, 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info'> = {
    'draft': 'default',
    'submitted': 'primary',
    'in_review': 'info',
    'approved': 'success',
    'conditionally_approved': 'warning',
    'declined': 'error',
    'withdrawn': 'default',
    'funded': 'success',
    'cancelled': 'error',
  };
  return colorMap[status] || 'default';
};

export const calculatePayment = (principal: number, rate: number, term: number): number => {
  const monthlyRate = rate / 100 / 12;
  if (monthlyRate === 0) {
    return principal / term;
  }
  const payment = principal * 
    (monthlyRate * Math.pow(1 + monthlyRate, term)) / 
    (Math.pow(1 + monthlyRate, term) - 1);
  return Math.round(payment * 100) / 100;
};

export const calculateAPR = (
  loanAmount: number,
  monthlyPayment: number,
  termMonths: number,
  fees: number = 0
): number => {
  // Simplified APR calculation
  const totalPaid = monthlyPayment * termMonths + fees;
  const totalInterest = totalPaid - loanAmount;
  const simpleRate = (totalInterest / loanAmount) * (12 / termMonths) * 100;
  return Math.round(simpleRate * 100) / 100;
};

export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validateSSN = (ssn: string): boolean => {
  const cleaned = ssn.replace(/\D/g, '');
  return cleaned.length === 9;
};

export const validatePhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length === 10;
};

export const validateVIN = (vin: string): boolean => {
  return vin.length === 17;
};

export const maskString = (str: string, visibleStart: number = 0, visibleEnd: number = 4): string => {
  if (str.length <= visibleStart + visibleEnd) return str;
  const start = str.substring(0, visibleStart);
  const end = str.substring(str.length - visibleEnd);
  const masked = '*'.repeat(str.length - visibleStart - visibleEnd);
  return `${start}${masked}${end}`;
};
