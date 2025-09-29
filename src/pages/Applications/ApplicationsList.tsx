import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  IconButton,
  Tooltip,
  Grid,
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  FilterList as FilterIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { Application, ApplicationStatus } from '../../types';
import { useAppSelector, useAppDispatch } from '../../store';
import {
  selectFilteredApplications,
  setApplications,
  setFilters,
  setPagination,
} from '../../store/slices/applicationsSlice';
import {
  formatDate,
  formatCurrency,
  formatApplicationStatus,
  getStatusColor,
} from '../../utils/formatters';

const ApplicationsList: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const applications = useAppSelector(selectFilteredApplications);
  
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | 'all'>('all');
  
  useEffect(() => {
    // Load mock data
    const mockApplications: Application[] = [
      {
        id: 'APP-001',
        dealershipId: 'dealer1',
        applicant: {
          id: 'app1',
          firstName: 'John',
          lastName: 'Doe',
          dateOfBirth: '1985-06-15',
          email: 'john.doe@email.com',
          phone: '555-123-4567',
          address: {
            street: '123 Main St',
            city: 'Dallas',
            state: 'TX',
            zip: '75201',
          },
          employment: {
            employerName: 'Tech Corp',
            monthlyIncome: 8500,
            employmentDurationMonths: 48,
            position: 'Senior Engineer',
          },
        },
        vehicle: {
          id: 'veh1',
          vin: '1HGBH41JXMN109186',
          year: 2024,
          make: 'Honda',
          model: 'Accord',
          mileage: 15,
          bookValue: 32000,
          type: 'new',
        },
        status: 'approved',
        dealStructure: {
          vehiclePrice: 32000,
          tradeInValue: 5000,
          tradeInPayoff: 3000,
          downPayment: 5000,
          rebates: 1000,
          fees: {
            documentation: 299,
            registration: 450,
            title: 75,
          },
          taxes: {
            salesTaxRate: 0.0825,
            countyTaxRate: 0.01,
          },
          financing: {
            amountFinanced: 24000,
            apr: 4.99,
            termMonths: 60,
            monthlyPayment: 452.58,
          },
          products: [],
        },
        createdAt: '2024-01-15T10:30:00Z',
        updatedAt: '2024-01-15T14:45:00Z',
        submittedBy: 'user1',
      },
      {
        id: 'APP-002',
        dealershipId: 'dealer1',
        applicant: {
          id: 'app2',
          firstName: 'Sarah',
          lastName: 'Johnson',
          dateOfBirth: '1990-03-22',
          email: 'sarah.j@email.com',
          phone: '555-234-5678',
          address: {
            street: '456 Oak Ave',
            city: 'Plano',
            state: 'TX',
            zip: '75024',
          },
          employment: {
            employerName: 'Finance Inc',
            monthlyIncome: 6500,
            employmentDurationMonths: 36,
          },
        },
        vehicle: {
          id: 'veh2',
          vin: '2T1BURHE4JC034567',
          year: 2023,
          make: 'Toyota',
          model: 'Corolla',
          mileage: 8500,
          bookValue: 24000,
          type: 'used',
        },
        status: 'in_review',
        createdAt: '2024-01-15T11:00:00Z',
        updatedAt: '2024-01-15T11:00:00Z',
        submittedBy: 'user2',
      },
      {
        id: 'APP-003',
        dealershipId: 'dealer1',
        applicant: {
          id: 'app3',
          firstName: 'Michael',
          lastName: 'Brown',
          dateOfBirth: '1988-09-10',
          email: 'mbrown@email.com',
          phone: '555-345-6789',
          address: {
            street: '789 Elm St',
            city: 'Fort Worth',
            state: 'TX',
            zip: '76102',
          },
          employment: {
            employerName: 'Retail Co',
            monthlyIncome: 4500,
            employmentDurationMonths: 24,
          },
        },
        status: 'conditionally_approved',
        createdAt: '2024-01-15T09:15:00Z',
        updatedAt: '2024-01-15T13:20:00Z',
        submittedBy: 'user1',
      },
      {
        id: 'APP-004',
        dealershipId: 'dealer1',
        applicant: {
          id: 'app4',
          firstName: 'Emily',
          lastName: 'Davis',
          dateOfBirth: '1992-11-05',
          email: 'edavis@email.com',
          phone: '555-456-7890',
          address: {
            street: '321 Pine Rd',
            city: 'Arlington',
            state: 'TX',
            zip: '76010',
          },
          employment: {
            employerName: 'Healthcare LLC',
            monthlyIncome: 5800,
            employmentDurationMonths: 60,
          },
        },
        status: 'funded',
        createdAt: '2024-01-14T16:30:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
        submittedBy: 'user3',
      },
      {
        id: 'APP-005',
        dealershipId: 'dealer1',
        applicant: {
          id: 'app5',
          firstName: 'Robert',
          lastName: 'Wilson',
          dateOfBirth: '1987-04-28',
          email: 'rwilson@email.com',
          phone: '555-567-8901',
          address: {
            street: '654 Cedar Ln',
            city: 'Irving',
            state: 'TX',
            zip: '75038',
          },
          employment: {
            employerName: 'Construction Inc',
            monthlyIncome: 5200,
            employmentDurationMonths: 18,
          },
        },
        status: 'declined',
        createdAt: '2024-01-15T08:45:00Z',
        updatedAt: '2024-01-15T09:30:00Z',
        submittedBy: 'user2',
      },
    ];
    
    dispatch(setApplications(mockApplications));
  }, [dispatch]);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
    dispatch(setPagination({ page: newPage + 1 }));
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
    dispatch(setPagination({ pageSize: parseInt(event.target.value, 10), page: 1 }));
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    dispatch(setFilters({ searchTerm: event.target.value }));
  };

  const handleStatusFilterChange = (event: any) => {
    setStatusFilter(event.target.value);
    dispatch(setFilters({ status: event.target.value }));
  };

  const handleViewApplication = (id: string) => {
    navigate(`/applications/${id}`);
  };

  const handleNewApplication = () => {
    navigate('/applications/new');
  };

  const handleRefresh = () => {
    // TODO: Refresh applications from IPC
  };

  // Paginate the filtered applications
  const paginatedApplications = applications.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Applications</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleNewApplication}
        >
          New Application
        </Button>
      </Box>

      <Paper sx={{ mb: 2, p: 2 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search by name or application ID..."
              value={searchTerm}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                label="Status"
                onChange={handleStatusFilterChange}
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="draft">Draft</MenuItem>
                <MenuItem value="submitted">Submitted</MenuItem>
                <MenuItem value="in_review">In Review</MenuItem>
                <MenuItem value="approved">Approved</MenuItem>
                <MenuItem value="conditionally_approved">Conditionally Approved</MenuItem>
                <MenuItem value="declined">Declined</MenuItem>
                <MenuItem value="funded">Funded</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={5} display="flex" justifyContent="flex-end">
            <Tooltip title="Refresh">
              <IconButton onClick={handleRefresh}>
                <RefreshIcon />
              </IconButton>
            </Tooltip>
          </Grid>
        </Grid>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Application ID</TableCell>
              <TableCell>Applicant Name</TableCell>
              <TableCell>Vehicle</TableCell>
              <TableCell align="right">Amount Requested</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Created Date</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedApplications.map((application) => (
              <TableRow key={application.id} hover>
                <TableCell>{application.id}</TableCell>
                <TableCell>
                  {application.applicant.firstName} {application.applicant.lastName}
                </TableCell>
                <TableCell>
                  {application.vehicle ? (
                    `${application.vehicle.year} ${application.vehicle.make} ${application.vehicle.model}`
                  ) : (
                    'N/A'
                  )}
                </TableCell>
                <TableCell align="right">
                  {application.dealStructure
                    ? formatCurrency(application.dealStructure.financing.amountFinanced)
                    : 'N/A'}
                </TableCell>
                <TableCell>
                  <Chip
                    label={formatApplicationStatus(application.status)}
                    size="small"
                    color={getStatusColor(application.status)}
                  />
                </TableCell>
                <TableCell>{formatDate(application.createdAt)}</TableCell>
                <TableCell align="center">
                  <Tooltip title="View">
                    <IconButton
                      size="small"
                      onClick={() => handleViewApplication(application.id)}
                    >
                      <ViewIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Edit">
                    <IconButton
                      size="small"
                      disabled={['funded', 'declined', 'cancelled'].includes(application.status)}
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
            {paginatedApplications.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                  <Typography color="textSecondary">
                    No applications found
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={applications.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>
    </Box>
  );
};

export default ApplicationsList;
