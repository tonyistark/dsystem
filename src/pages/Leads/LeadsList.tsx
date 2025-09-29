import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Drawer,
  ToggleButton,
  ToggleButtonGroup,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  TablePagination,
  Stack,
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Close as CloseIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Sms as SmsIcon,
} from '@mui/icons-material';
import { useAppDispatch } from '../../store';
import { addNotification } from '../../store/slices/uiSlice';
import { useNavigate } from 'react-router-dom';

interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  status: 'Active' | 'Inactive' | 'Converted';
  source: string;
  preQualification: string | null;
  assignedTo: string;
  phone: string;
  email: string;
  createdAt: string;
  lastUpdated: string;
  hasTradeIn: boolean;
  hasVehicle: boolean;
  leadAge: number;
}

const mockLeads: Lead[] = [
  {
    id: '1',
    firstName: 'Bob',
    lastName: 'Dylan',
    status: 'Active',
    source: 'Walk In',
    preQualification: 'No Application',
    assignedTo: 'Unassigned',
    phone: '(555) 234-5678',
    email: 'bob@dylan.com',
    createdAt: 'Today, 10:25 PM',
    lastUpdated: 'Today, 10:27 PM',
    hasTradeIn: false,
    hasVehicle: true,
    leadAge: 0,
  },
  {
    id: '2',
    firstName: 'Gerald',
    lastName: 'Twist',
    status: 'Active',
    source: 'Walk In',
    preQualification: 'No Application',
    assignedTo: 'autoinator 6',
    phone: '(555) 234-5678',
    email: 'gerald@twist.com',
    createdAt: 'Today, 10:27 PM',
    lastUpdated: 'Today, 10:27 PM',
    hasTradeIn: false,
    hasVehicle: false,
    leadAge: 0,
  },
  {
    id: '3',
    firstName: 'Click',
    lastName: 'Ste',
    status: 'Active',
    source: 'Walk In',
    preQualification: null,
    assignedTo: 'Unassigned',
    phone: '(555) 234-5678',
    email: 'click@ste.com',
    createdAt: '06/30/2025 1:51 PM',
    lastUpdated: '06/30/2025 1:51 PM',
    hasTradeIn: true,
    hasVehicle: false,
    leadAge: 0,
  },
  {
    id: '4',
    firstName: 'Sarah',
    lastName: 'Johnson',
    status: 'Active',
    source: 'Online',
    preQualification: 'Pre-approved',
    assignedTo: 'Sales Rep 1',
    phone: '(555) 444-5555',
    email: 'sarah.johnson@email.com',
    createdAt: 'Today, 9:15 AM',
    lastUpdated: 'Today, 11:30 AM',
    hasTradeIn: false,
    hasVehicle: true,
    leadAge: 0,
  },
  {
    id: '5',
    firstName: 'Michael',
    lastName: 'Chen',
    status: 'Active',
    source: 'Referral',
    preQualification: 'Approved',
    assignedTo: 'Sales Rep 2',
    phone: '(555) 777-8888',
    email: 'michael.chen@email.com',
    createdAt: 'Yesterday, 3:45 PM',
    lastUpdated: 'Today, 8:20 AM',
    hasTradeIn: true,
    hasVehicle: true,
    leadAge: 1,
  },
  {
    id: '6',
    firstName: 'James',
    lastName: 'Dean',
    status: 'Active',
    source: 'AutoNavigator',
    preQualification: 'No Application',
    assignedTo: 'Unassigned',
    phone: '(407) 507-7567',
    email: 'james@dean.com',
    createdAt: '09/15/2025 3:17 PM',
    lastUpdated: '09/15/2025 3:17 PM',
    hasTradeIn: false,
    hasVehicle: false,
    leadAge: 2,
  },
  {
    id: '7',
    firstName: 'Janinaaaa',
    lastName: 'Sapata',
    status: 'Active',
    source: 'Walk In',
    preQualification: null,
    assignedTo: 'Unassigned',
    phone: '(333) 333-3351',
    email: 'janina@sapata.com',
    createdAt: '07/10/2025 4:19 PM',
    lastUpdated: '07/10/2025 4:19 PM',
    hasTradeIn: false,
    hasVehicle: false,
    leadAge: 1,
  },
  {
    id: '8',
    firstName: 'Sup',
    lastName: 'Ahhsghdfhfhfr',
    status: 'Active',
    source: 'Phone',
    preQualification: null,
    assignedTo: 'Mar M',
    phone: '(222) 222-2222',
    email: 'sup@test.com',
    createdAt: '07/10/2025 9:46 AM',
    lastUpdated: '07/10/2025 9:46 AM',
    hasTradeIn: false,
    hasVehicle: false,
    leadAge: 1,
  },
  {
    id: '9',
    firstName: 'Sup',
    lastName: 'Sfhjejdjejejfejef',
    status: 'Active',
    source: 'Phone',
    preQualification: null,
    assignedTo: 'autoinator 5',
    phone: '(222) 222-2221',
    email: 'sup2@test.com',
    createdAt: '04/16/2025 10:37 AM',
    lastUpdated: '04/16/2025 10:37 AM',
    hasTradeIn: false,
    hasVehicle: false,
    leadAge: 4,
  },
  {
    id: '10',
    firstName: 'Dave',
    lastName: 'Hunter',
    status: 'Active',
    source: 'PrivateLabel',
    preQualification: 'No Application',
    assignedTo: 'autoinator 4',
    phone: '(555) 444-7777',
    email: 'dave@hunter.com',
    createdAt: '07/09/2025 5:57 PM',
    lastUpdated: '07/09/2025 5:57 PM',
    hasTradeIn: false,
    hasVehicle: false,
    leadAge: 1,
  },
];

interface CreateLeadForm {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  communicationPreference: 'Call' | 'Text' | 'Email';
  referralSource: string;
  notes: string;
  leadType: 'Sales' | 'Service' | 'Finance' | 'Referral';
}

const LeadsList: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>(mockLeads);
  const [searchTerm, setSearchTerm] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  
  // Filters
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  
  // Create Lead Form State
  const [formData, setFormData] = useState<CreateLeadForm>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    communicationPreference: 'Call',
    referralSource: '',
    notes: '',
    leadType: 'Sales',
  });

  useEffect(() => {
    let filtered = [...leads];
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(lead => 
        `${lead.firstName} ${lead.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm)
      );
    }
    
    // Apply active filters
    if (activeFilters.includes('Active')) {
      filtered = filtered.filter(lead => lead.status === 'Active');
    }
    if (activeFilters.includes('Unassigned')) {
      filtered = filtered.filter(lead => lead.assignedTo === 'Unassigned');
    }
    if (activeFilters.includes('Has trade-in')) {
      filtered = filtered.filter(lead => lead.hasTradeIn);
    }
    if (activeFilters.includes('Has vehicle')) {
      filtered = filtered.filter(lead => lead.hasVehicle);
    }
    
    setFilteredLeads(filtered);
    setPage(0);
  }, [searchTerm, activeFilters, leads]);

  const handleFilterToggle = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const handleClearFilters = () => {
    setActiveFilters([]);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return { bgcolor: '#dcfce7', color: '#166534' };
      case 'Inactive':
        return { bgcolor: '#f1f5f9', color: '#475569' };
      case 'Converted':
        return { bgcolor: '#e0e7ff', color: '#1e293b' };
      default:
        return { bgcolor: '#f1f5f9', color: '#475569' };
    }
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleCreateLead = () => {
    // Validate form
    if (!formData.firstName || !formData.lastName || !formData.phone) {
      dispatch(addNotification({
        id: Date.now().toString(),
        type: 'error',
        message: 'Please fill in all required fields',
      }));
      return;
    }

    // Create new lead
    const newLead: Lead = {
      id: Date.now().toString(),
      firstName: formData.firstName,
      lastName: formData.lastName,
      status: 'Active',
      source: formData.referralSource || 'Direct',
      preQualification: null,
      assignedTo: 'Unassigned',
      phone: formData.phone,
      email: formData.email,
      createdAt: new Date().toLocaleString(),
      lastUpdated: new Date().toLocaleString(),
      hasTradeIn: false,
      hasVehicle: false,
      leadAge: 0,
    };

    setLeads(prev => [newLead, ...prev]);
    
    dispatch(addNotification({
      id: Date.now().toString(),
      type: 'success',
      message: 'Lead created successfully',
    }));

    // Reset form and close drawer
    setFormData({
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      communicationPreference: 'Call',
      referralSource: '',
      notes: '',
      leadType: 'Sales',
    });
    setDrawerOpen(false);
  };

  const paginatedLeads = filteredLeads.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ 
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      p: 3,
      minHeight: 0,
      width: '100%',
      maxWidth: '100%',
    }}>
      {/* Header */}
      <Box sx={{ 
        mb: 3,
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        width: '100%',
      }}>
        <Typography variant="h4" sx={{ fontWeight: 500, color: '#0f172a', letterSpacing: '-0.02em' }}>Leads</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setDrawerOpen(true)}
          sx={{
            backgroundColor: '#1e293b',
            color: '#ffffff',
            '&:hover': {
              backgroundColor: '#0f172a',
              transform: 'translateY(-1px)',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.15)',
            },
            transition: 'all 0.2s ease',
            textTransform: 'none',
            fontWeight: 500,
            px: 3,
            py: 1,
            borderRadius: 1.5,
            boxShadow: '0 2px 4px rgba(15, 23, 42, 0.08)',
          }}
        >
          Create Lead
        </Button>
      </Box>

      {/* Search and Filters */}
      <Box sx={{ mb: 3, width: '100%' }}>
        <TextField
          fullWidth
          placeholder="Search by name or contact info"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#9ca3af' }} />
              </InputAdornment>
            ),
          }}
          sx={{ 
            mb: 2,
            '& .MuiOutlinedInput-root': {
              backgroundColor: '#ffffff',
              borderRadius: 1.5,
              '& fieldset': {
                borderColor: '#e2e8f0',
                borderWidth: 1,
              },
              '&:hover fieldset': {
                borderColor: '#cbd5e1',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#1e293b',
                borderWidth: 2,
              },
            },
            '& .MuiInputBase-input': {
              fontSize: '0.925rem',
            },
          }}
        />
        
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ width: '100%' }}>
          <Button
            variant={activeFilters.includes('Active') ? 'contained' : 'outlined'}
            size="small"
            onClick={() => handleFilterToggle('Active')}
            sx={{
              borderRadius: 1.5,
              textTransform: 'none',
              px: 2.5,
              py: 0.75,
              fontSize: '0.875rem',
              fontWeight: 500,
              borderColor: activeFilters.includes('Active') ? '#1e293b' : '#e2e8f0',
              color: activeFilters.includes('Active') ? '#ffffff' : '#64748b',
              backgroundColor: activeFilters.includes('Active') ? '#1e293b' : '#ffffff',
              '&:hover': {
                borderColor: '#1e293b',
                backgroundColor: activeFilters.includes('Active') ? '#0f172a' : '#f8fafc',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Active
          </Button>
          <Button
            variant={activeFilters.includes('Unassigned') ? 'contained' : 'outlined'}
            size="small"
            onClick={() => handleFilterToggle('Unassigned')}
            sx={{
              borderRadius: 1.5,
              textTransform: 'none',
              px: 2.5,
              py: 0.75,
              fontSize: '0.875rem',
              fontWeight: 500,
              borderColor: activeFilters.includes('Unassigned') ? '#1e293b' : '#e2e8f0',
              color: activeFilters.includes('Unassigned') ? '#ffffff' : '#64748b',
              backgroundColor: activeFilters.includes('Unassigned') ? '#1e293b' : '#ffffff',
              '&:hover': {
                borderColor: '#1e293b',
                backgroundColor: activeFilters.includes('Unassigned') ? '#0f172a' : '#f8fafc',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Unassigned
          </Button>
          <Button
            variant={activeFilters.includes('Has trade-in') ? 'contained' : 'outlined'}
            size="small"
            onClick={() => handleFilterToggle('Has trade-in')}
            sx={{
              borderRadius: 1.5,
              textTransform: 'none',
              px: 2.5,
              py: 0.75,
              fontSize: '0.875rem',
              fontWeight: 500,
              borderColor: activeFilters.includes('Has trade-in') ? '#1e293b' : '#e2e8f0',
              color: activeFilters.includes('Has trade-in') ? '#ffffff' : '#64748b',
              backgroundColor: activeFilters.includes('Has trade-in') ? '#1e293b' : '#ffffff',
              '&:hover': {
                borderColor: '#1e293b',
                backgroundColor: activeFilters.includes('Has trade-in') ? '#0f172a' : '#f8fafc',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Has trade-in
          </Button>
          <Button
            variant={activeFilters.includes('Has vehicle') ? 'contained' : 'outlined'}
            size="small"
            onClick={() => handleFilterToggle('Has vehicle')}
            sx={{
              borderRadius: 1.5,
              textTransform: 'none',
              px: 2.5,
              py: 0.75,
              fontSize: '0.875rem',
              fontWeight: 500,
              borderColor: activeFilters.includes('Has vehicle') ? '#1e293b' : '#e2e8f0',
              color: activeFilters.includes('Has vehicle') ? '#ffffff' : '#64748b',
              backgroundColor: activeFilters.includes('Has vehicle') ? '#1e293b' : '#ffffff',
              '&:hover': {
                borderColor: '#1e293b',
                backgroundColor: activeFilters.includes('Has vehicle') ? '#0f172a' : '#f8fafc',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Has vehicle
          </Button>
          <Button
            variant="outlined"
            size="small"
            disabled
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              px: 2,
              borderColor: '#e5e7eb',
              color: '#9ca3af',
              '&.Mui-disabled': {
                borderColor: '#f3f4f6',
                color: '#d1d5db',
              },
            }}
          >
            Pre-qualification
          </Button>
          <Button
            variant="outlined"
            size="small"
            disabled
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              px: 2,
              borderColor: '#e5e7eb',
              color: '#9ca3af',
              '&.Mui-disabled': {
                borderColor: '#f3f4f6',
                color: '#d1d5db',
              },
            }}
          >
            Lead age
          </Button>
          {activeFilters.length > 0 && (
            <Button
              variant="text"
              size="small"
              onClick={handleClearFilters}
              sx={{ 
                color: '#6b7280',
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: '#f8fafc',
                  color: '#8b5cf6',
                },
              }}
            >
              Clear all
            </Button>
          )}
        </Stack>
      </Box>

      {/* Leads Table */}
      <Box sx={{ 
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
      }}>
        <TableContainer 
          component={Paper} 
          sx={{ 
            width: '100%',
            flex: 1,
            overflow: 'auto',
            borderRadius: 2,
            border: '1px solid #e2e8f0',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
            backgroundColor: '#ffffff',
            '& .MuiTable-root': {
              minWidth: '100%',
            },
          }}
        >
          <Table sx={{ width: '100%', tableLayout: 'fixed' }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                <TableCell sx={{ fontWeight: 600, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', py: 2 }}>Name</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', py: 2 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', py: 2 }}>Source</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', py: 2 }}>Pre-Qualification</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', py: 2 }}>Assigned To</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedLeads.map((lead) => (
                <TableRow 
                  key={lead.id} 
                  hover
                  sx={{
                    '&:hover': {
                      backgroundColor: '#f8fafc',
                      cursor: 'pointer',
                    },
                    borderBottom: '1px solid #f1f5f9',
                    transition: 'background-color 0.15s ease',
                  }}
                  onDoubleClick={() => navigate(`/navigator/dms/${lead.id}`)}
                >
                  <TableCell>
                    <Box>
                      <Typography variant="body2" fontWeight="medium">
                        {lead.firstName} {lead.lastName}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {lead.createdAt}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={lead.status}
                      size="small"
                      sx={{
                        ...getStatusColor(lead.status),
                        fontWeight: 500,
                        borderRadius: 1,
                        fontSize: '0.75rem',
                        height: 24,
                        border: 'none',
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2">{lead.source}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {lead.lastUpdated}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    {lead.preQualification || '-'}
                  </TableCell>
                  <TableCell>{lead.assignedTo}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={filteredLeads.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{ 
            borderTop: '1px solid #e2e8f0',
            backgroundColor: '#ffffff',
          }}
        />
      </Box>

      {/* Create Lead Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: { width: 400, p: 3 }
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5">Create lead</Typography>
          <IconButton onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Name Fields */}
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              label="First name"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              fullWidth
              required
            />
            <TextField
              label="Last name"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              fullWidth
              required
            />
          </Box>

          {/* Phone Number */}
          <TextField
            label="Phone number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="444-444-4444"
            fullWidth
            required
          />

          {/* Email Address */}
          <TextField
            label="Email address"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            fullWidth
          />

          {/* Communication Preference */}
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Communication preference (optional)
            </Typography>
            <ToggleButtonGroup
              value={formData.communicationPreference}
              exclusive
              onChange={(_e, value) => value && setFormData({ ...formData, communicationPreference: value })}
              fullWidth
            >
              <ToggleButton value="Call" sx={{ flex: 1 }}>
                <PhoneIcon sx={{ mr: 1 }} fontSize="small" />
                Call
              </ToggleButton>
              <ToggleButton value="Text" sx={{ flex: 1 }}>
                <SmsIcon sx={{ mr: 1 }} fontSize="small" />
                Text
              </ToggleButton>
              <ToggleButton value="Email" sx={{ flex: 1 }}>
                <EmailIcon sx={{ mr: 1 }} fontSize="small" />
                Email
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>

          {/* Referral Source */}
          <FormControl fullWidth>
            <InputLabel>Referral source</InputLabel>
            <Select
              value={formData.referralSource}
              label="Referral source"
              onChange={(e) => setFormData({ ...formData, referralSource: e.target.value })}
            >
              <MenuItem value="">Change car buying for...</MenuItem>
              <MenuItem value="Walk In">Walk In</MenuItem>
              <MenuItem value="Phone">Phone</MenuItem>
              <MenuItem value="Website">Website</MenuItem>
              <MenuItem value="Referral">Referral</MenuItem>
              <MenuItem value="Social Media">Social Media</MenuItem>
            </Select>
          </FormControl>

          {/* Notes */}
          <TextField
            label="Notes (if known, add a vehicle type to help your salesperson help them)"
            multiline
            rows={4}
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            fullWidth
          />

          {/* Lead Type */}
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Lead type
            </Typography>
            <ToggleButtonGroup
              value={formData.leadType}
              exclusive
              onChange={(_e, value) => value && setFormData({ ...formData, leadType: value })}
              fullWidth
            >
              <ToggleButton value="Sales" sx={{ flex: 1 }}>
                Sales
              </ToggleButton>
              <ToggleButton value="Service" sx={{ flex: 1 }}>
                Service
              </ToggleButton>
              <ToggleButton value="Finance" sx={{ flex: 1 }}>
                Finance
              </ToggleButton>
              <ToggleButton value="Referral" sx={{ flex: 1 }}>
                Referral
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>

          {/* Referral Info */}
          <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
            Referrals should be from someone that has purchased a vehicle from and sent
            a customer to us! (For example, I purchased a vehicle last year and sent my
            friend Sally to us. I am a Referral source (for) Sally, and Sally can be tracked
            as a referral lead!) Let's celebrate the wins!
          </Typography>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => setDrawerOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              fullWidth
              onClick={handleCreateLead}
            >
              Save
            </Button>
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
};

export default LeadsList;
