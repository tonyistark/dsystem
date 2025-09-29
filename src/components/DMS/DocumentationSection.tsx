import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Chip,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  LinearProgress,
  Stepper,
  Step,
  StepLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  Description as DocumentIcon,
  CloudUpload as UploadIcon,
  GetApp as DownloadIcon,
  Edit as EditIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  Visibility as ViewIcon,
  Send as SendIcon,
  Security as SecurityIcon,
  Gavel as ComplianceIcon,
  ExpandMore as ExpandMoreIcon,
  Assignment as ContractIcon,
  Draw as SignatureIcon,
} from '@mui/icons-material';
import { Documentation } from '../../types/aiDms';

interface DocumentationSectionProps {
  data: Documentation;
  onChange: (updates: Partial<Documentation>) => void;
  onValidationChange: (errors: string[]) => void;
}

// Mock document templates and requirements
const documentTemplates = [
  {
    id: 'purchase_agreement',
    name: 'Purchase Agreement',
    category: 'Sales Contract',
    required: true,
    description: 'Primary sales contract with all terms and conditions',
    template: 'Standard Purchase Agreement Template v2.1',
    compliance: ['Truth in Lending', 'State Disclosure Requirements'],
  },
  {
    id: 'financing_contract',
    name: 'Financing Contract',
    category: 'Financing',
    required: true,
    description: 'Loan agreement with lender terms and payment schedule',
    template: 'Auto Loan Contract Template v1.8',
    compliance: ['TILA-RESPA', 'Fair Credit Reporting Act'],
  },
  {
    id: 'trade_title',
    name: 'Trade-In Title Transfer',
    category: 'Trade Documentation',
    required: false,
    description: 'Title transfer documentation for trade-in vehicle',
    template: 'Title Transfer Form Template v1.2',
    compliance: ['DMV Requirements', 'Lien Release Documentation'],
  },
  {
    id: 'warranty_agreement',
    name: 'Extended Warranty Agreement',
    category: 'F&I Products',
    required: false,
    description: 'Extended warranty terms and coverage details',
    template: 'Warranty Contract Template v1.5',
    compliance: ['Service Contract Regulations', 'Consumer Protection Act'],
  },
  {
    id: 'gap_insurance',
    name: 'GAP Insurance Policy',
    category: 'F&I Products',
    required: false,
    description: 'GAP insurance coverage documentation',
    template: 'GAP Insurance Policy Template v1.3',
    compliance: ['Insurance Regulations', 'State Filing Requirements'],
  },
  {
    id: 'delivery_receipt',
    name: 'Vehicle Delivery Receipt',
    category: 'Delivery',
    required: true,
    description: 'Confirmation of vehicle delivery and condition',
    template: 'Delivery Receipt Template v1.1',
    compliance: ['Consumer Rights Disclosure'],
  },
];

const complianceChecks = [
  {
    id: 'truth_in_lending',
    name: 'Truth in Lending Disclosure',
    description: 'Federal requirement for financing terms disclosure',
    status: 'pending',
    required: true,
  },
  {
    id: 'state_disclosure',
    name: 'State Disclosure Requirements',
    description: 'State-specific consumer protection disclosures',
    status: 'pending',
    required: true,
  },
  {
    id: 'privacy_notice',
    name: 'Privacy Notice',
    description: 'Customer data privacy and usage disclosure',
    status: 'pending',
    required: true,
  },
  {
    id: 'warranty_disclosure',
    name: 'Warranty Disclosure',
    description: 'Manufacturer and extended warranty information',
    status: 'pending',
    required: false,
  },
];

const DocumentationSection: React.FC<DocumentationSectionProps> = ({
  data,
  onChange,
  onValidationChange,
}) => {
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [selectedDocuments, setSelectedDocuments] = useState<any[]>([]);
  const [documentStatus, setDocumentStatus] = useState<Record<string, string>>({});
  const [signatureStatus, setSignatureStatus] = useState<Record<string, boolean>>({});
  const [complianceStatus, setComplianceStatus] = useState<Record<string, string>>({});
  const [eSignatureDialog, setESignatureDialog] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<any>(null);

  // Initialize with defaults
  const docData = useMemo(() => ({
    requiredDocuments: data.requiredDocuments || [],
    generatedDocuments: data.generatedDocuments || [],
    signatureStatus: data.signatureStatus || {},
    complianceChecklist: data.complianceChecklist || {},
    deliveryDocuments: data.deliveryDocuments || [],
    ...data,
  }), [data]);

  // Validation
  useEffect(() => {
    const errors: string[] = [];
    
    // Check required documents
    const requiredDocs = documentTemplates.filter(doc => doc.required);
    requiredDocs.forEach(doc => {
      if (!documentStatus[doc.id] || documentStatus[doc.id] !== 'completed') {
        errors.push(`${doc.name} is required`);
      }
    });

    // Check required compliance items
    const requiredCompliance = complianceChecks.filter(check => check.required);
    requiredCompliance.forEach(check => {
      if (!complianceStatus[check.id] || complianceStatus[check.id] !== 'completed') {
        errors.push(`${check.name} compliance check required`);
      }
    });

    // Check signatures for completed documents
    Object.entries(documentStatus).forEach(([docId, status]) => {
      if (status === 'completed' && !signatureStatus[docId]) {
        const doc = documentTemplates.find(d => d.id === docId);
        if (doc) {
          errors.push(`${doc.name} requires customer signature`);
        }
      }
    });
    
    setValidationErrors(errors);
    onValidationChange(errors);
  }, [documentStatus, complianceStatus, signatureStatus, onValidationChange]);

  const handleDocumentGeneration = (documentId: string) => {
    setDocumentStatus(prev => ({ ...prev, [documentId]: 'generating' }));
    
    // Simulate document generation
    setTimeout(() => {
      setDocumentStatus(prev => ({ ...prev, [documentId]: 'ready' }));
    }, 2000);
  };

  const handleDocumentReview = (documentId: string) => {
    setDocumentStatus(prev => ({ ...prev, [documentId]: 'under_review' }));
    
    // Simulate review process
    setTimeout(() => {
      setDocumentStatus(prev => ({ ...prev, [documentId]: 'completed' }));
    }, 1500);
  };

  const handleESignature = (documentId: string) => {
    setSelectedDocument(documentTemplates.find(doc => doc.id === documentId));
    setESignatureDialog(true);
  };

  const completeESignature = () => {
    if (selectedDocument) {
      setSignatureStatus(prev => ({ ...prev, [selectedDocument.id]: true }));
      setESignatureDialog(false);
      setSelectedDocument(null);
    }
  };

  const handleComplianceCheck = (checkId: string, status: string) => {
    setComplianceStatus(prev => ({ ...prev, [checkId]: status }));
  };

  const getDocumentStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return { bgcolor: '#dcfce7', color: '#166534' };
      case 'ready': return { bgcolor: '#dbeafe', color: '#1d4ed8' };
      case 'under_review': return { bgcolor: '#fef3c7', color: '#92400e' };
      case 'generating': return { bgcolor: '#f3e8ff', color: '#7c3aed' };
      default: return { bgcolor: '#f1f5f9', color: '#475569' };
    }
  };

  const getComplianceStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return { bgcolor: '#dcfce7', color: '#166534' };
      case 'in_progress': return { bgcolor: '#fef3c7', color: '#92400e' };
      case 'failed': return { bgcolor: '#fee2e2', color: '#dc2626' };
      default: return { bgcolor: '#f1f5f9', color: '#475569' };
    }
  };

  const overallProgress = useMemo(() => {
    const totalItems = documentTemplates.length + complianceChecks.length;
    const completedDocs = Object.values(documentStatus).filter(status => status === 'completed').length;
    const completedCompliance = Object.values(complianceStatus).filter(status => status === 'completed').length;
    const completed = completedDocs + completedCompliance;
    
    return totalItems > 0 ? (completed / totalItems) * 100 : 0;
  }, [documentStatus, complianceStatus]);

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Document Generation */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <DocumentIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Document Generation & Management
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Progress: {Math.round(overallProgress)}%
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={overallProgress} 
                    sx={{ width: 100, height: 8, borderRadius: 4 }}
                  />
                </Box>
              </Box>

              {documentTemplates.map((template) => {
                const status = documentStatus[template.id] || 'not_started';
                const isSigned = signatureStatus[template.id] || false;
                
                return (
                  <Accordion key={template.id} sx={{ mb: 1 }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', mr: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <ContractIcon sx={{ color: '#8b5cf6' }} />
                          <Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                              {template.name}
                              {template.required && <Chip label="Required" size="small" sx={{ ml: 1, bgcolor: '#fee2e2', color: '#dc2626' }} />}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {template.category}
                            </Typography>
                          </Box>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {isSigned && <SignatureIcon sx={{ color: '#16a34a', fontSize: 20 }} />}
                          <Chip
                            label={status.replace('_', ' ').toUpperCase()}
                            size="small"
                            sx={{
                              ...getDocumentStatusColor(status),
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          {template.description}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Template: {template.template}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                        {status === 'not_started' && (
                          <Button
                            variant="contained"
                            size="small"
                            startIcon={<DocumentIcon />}
                            onClick={() => handleDocumentGeneration(template.id)}
                            sx={{ backgroundColor: '#8b5cf6', '&:hover': { backgroundColor: '#7c3aed' } }}
                          >
                            Generate Document
                          </Button>
                        )}
                        
                        {status === 'generating' && (
                          <Button variant="outlined" size="small" disabled>
                            Generating...
                          </Button>
                        )}
                        
                        {status === 'ready' && (
                          <>
                            <Button
                              variant="outlined"
                              size="small"
                              startIcon={<ViewIcon />}
                              onClick={() => handleDocumentReview(template.id)}
                            >
                              Review Document
                            </Button>
                            <Button
                              variant="outlined"
                              size="small"
                              startIcon={<DownloadIcon />}
                            >
                              Download
                            </Button>
                          </>
                        )}
                        
                        {status === 'under_review' && (
                          <Button variant="outlined" size="small" disabled>
                            Under Review...
                          </Button>
                        )}
                        
                        {status === 'completed' && !isSigned && (
                          <>
                            <Button
                              variant="contained"
                              size="small"
                              startIcon={<SignatureIcon />}
                              onClick={() => handleESignature(template.id)}
                              sx={{ backgroundColor: '#16a34a', '&:hover': { backgroundColor: '#15803d' } }}
                            >
                              E-Sign Document
                            </Button>
                            <Button
                              variant="outlined"
                              size="small"
                              startIcon={<EditIcon />}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="outlined"
                              size="small"
                              startIcon={<DownloadIcon />}
                            >
                              Download
                            </Button>
                          </>
                        )}
                        
                        {status === 'completed' && isSigned && (
                          <>
                            <Chip
                              label="Signed & Complete"
                              size="small"
                              sx={{ bgcolor: '#dcfce7', color: '#166534', fontWeight: 600 }}
                            />
                            <Button
                              variant="outlined"
                              size="small"
                              startIcon={<DownloadIcon />}
                            >
                              Download Final
                            </Button>
                          </>
                        )}
                      </Box>

                      {template.compliance.length > 0 && (
                        <Box>
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                            Compliance Requirements:
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5, flexWrap: 'wrap' }}>
                            {template.compliance.map((req, idx) => (
                              <Chip
                                key={idx}
                                label={req}
                                size="small"
                                variant="outlined"
                                sx={{ fontSize: '0.7rem' }}
                              />
                            ))}
                          </Box>
                        </Box>
                      )}
                    </AccordionDetails>
                  </Accordion>
                );
              })}
            </CardContent>
          </Card>
        </Grid>

        {/* Compliance & E-Signature */}
        <Grid item xs={12} lg={4}>
          <Grid container spacing={2}>
            {/* Compliance Checklist */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <ComplianceIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Compliance Checklist
                    </Typography>
                  </Box>

                  {complianceChecks.map((check) => {
                    const status = complianceStatus[check.id] || 'pending';
                    
                    return (
                      <Box key={check.id} sx={{ mb: 2, p: 2, border: '1px solid #e2e8f0', borderRadius: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {check.name}
                            {check.required && <Chip label="Required" size="small" sx={{ ml: 1, bgcolor: '#fee2e2', color: '#dc2626' }} />}
                          </Typography>
                          <Chip
                            label={status.replace('_', ' ').toUpperCase()}
                            size="small"
                            sx={{
                              ...getComplianceStatusColor(status),
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {check.description}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<CheckIcon />}
                            onClick={() => handleComplianceCheck(check.id, 'completed')}
                            disabled={status === 'completed'}
                          >
                            Complete
                          </Button>
                          {status !== 'pending' && (
                            <Button
                              size="small"
                              variant="outlined"
                              startIcon={<CloseIcon />}
                              onClick={() => handleComplianceCheck(check.id, 'pending')}
                            >
                              Reset
                            </Button>
                          )}
                        </Box>
                      </Box>
                    );
                  })}
                </CardContent>
              </Card>
            </Grid>

            {/* E-Signature Status */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <SignatureIcon sx={{ mr: 1, color: '#8b5cf6' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      E-Signature Status
                    </Typography>
                  </Box>

                  {documentTemplates.filter(doc => documentStatus[doc.id] === 'completed').map((doc) => {
                    const isSigned = signatureStatus[doc.id] || false;
                    
                    return (
                      <Box key={doc.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="body2">{doc.name}</Typography>
                        {isSigned ? (
                          <Chip
                            label="Signed"
                            size="small"
                            sx={{ bgcolor: '#dcfce7', color: '#166534', fontWeight: 600 }}
                          />
                        ) : (
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => handleESignature(doc.id)}
                          >
                            Sign
                          </Button>
                        )}
                      </Box>
                    );
                  })}

                  {Object.keys(documentStatus).filter(id => documentStatus[id] === 'completed').length === 0 && (
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                      Complete document generation to enable e-signatures
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Validation Errors */}
        {validationErrors.length > 0 && (
          <Grid item xs={12}>
            <Alert severity="warning">
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Documentation Issues ({validationErrors.length})
              </Typography>
              {validationErrors.map((error, idx) => (
                <Typography key={idx} variant="body2">
                  • {error}
                </Typography>
              ))}
            </Alert>
          </Grid>
        )}
      </Grid>

      {/* E-Signature Dialog */}
      <Dialog open={eSignatureDialog} onClose={() => setESignatureDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <SignatureIcon sx={{ mr: 1, color: '#8b5cf6' }} />
            E-Signature: {selectedDocument?.name}
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <SecurityIcon sx={{ fontSize: 64, color: '#8b5cf6', mb: 2 }} />
            <Typography variant="h6" sx={{ mb: 2 }}>
              Secure Electronic Signature
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              By clicking "Sign Document", you agree to electronically sign this document.
              This signature has the same legal effect as a handwritten signature.
            </Typography>
            <Box sx={{ bgcolor: '#f8fafc', p: 2, borderRadius: 2, mb: 3 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                Document: {selectedDocument?.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Template: {selectedDocument?.template}
              </Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setESignatureDialog(false)}>Cancel</Button>
          <Button 
            onClick={completeESignature}
            variant="contained"
            startIcon={<SignatureIcon />}
            sx={{ backgroundColor: '#16a34a', '&:hover': { backgroundColor: '#15803d' } }}
          >
            Sign Document
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DocumentationSection;
