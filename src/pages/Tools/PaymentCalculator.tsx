import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Paper,
  Divider,
} from '@mui/material';
import { calculatePayment, formatCurrencyWithCents } from '../../utils/formatters';

const PaymentCalculator: React.FC = () => {
  const [vehiclePrice, setVehiclePrice] = useState<number>(35000);
  const [downPayment, setDownPayment] = useState<number>(5000);
  const [tradeInValue, setTradeInValue] = useState<number>(0);
  const [apr, setApr] = useState<number>(4.99);
  const [termMonths, setTermMonths] = useState<number>(60);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(0);

  const handleCalculate = () => {
    const amountFinanced = vehiclePrice - downPayment - tradeInValue;
    const payment = calculatePayment(amountFinanced, apr, termMonths);
    setMonthlyPayment(payment);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Payment Calculator
      </Typography>
      
      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        <Box sx={{ flex: 1 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Vehicle & Financing Details
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  label="Vehicle Price"
                  type="number"
                  value={vehiclePrice}
                  onChange={(e) => setVehiclePrice(Number(e.target.value))}
                  InputProps={{
                    startAdornment: '$',
                  }}
                />
                
                <TextField
                  label="Down Payment"
                  type="number"
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  InputProps={{
                    startAdornment: '$',
                  }}
                />
                
                <TextField
                  label="Trade-in Value"
                  type="number"
                  value={tradeInValue}
                  onChange={(e) => setTradeInValue(Number(e.target.value))}
                  InputProps={{
                    startAdornment: '$',
                  }}
                />
                
                <TextField
                  label="APR (%)"
                  type="number"
                  value={apr}
                  onChange={(e) => setApr(Number(e.target.value))}
                  inputProps={{
                    step: 0.01,
                    min: 0,
                    max: 30,
                  }}
                />
                
                <TextField
                  label="Term (Months)"
                  type="number"
                  value={termMonths}
                  onChange={(e) => setTermMonths(Number(e.target.value))}
                  inputProps={{
                    step: 12,
                    min: 12,
                    max: 84,
                  }}
                />
                
                <Button 
                  variant="contained" 
                  size="large" 
                  onClick={handleCalculate}
                  fullWidth
                >
                  Calculate Payment
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Box>
        
        <Box sx={{ flex: 1 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Calculation Results
              </Typography>
              
              <Paper sx={{ p: 2, bgcolor: 'background.default' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Amount Financed
                    </Typography>
                    <Typography variant="h5">
                      {formatCurrencyWithCents(vehiclePrice - downPayment - tradeInValue)}
                    </Typography>
                  </Box>
                  
                  <Divider />
                  
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Monthly Payment
                    </Typography>
                    <Typography variant="h4" color="primary">
                      {formatCurrencyWithCents(monthlyPayment)}
                    </Typography>
                  </Box>
                  
                  <Divider />
                  
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Total of Payments
                    </Typography>
                    <Typography variant="h5">
                      {formatCurrencyWithCents(monthlyPayment * termMonths)}
                    </Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Total Interest
                    </Typography>
                    <Typography variant="h5">
                      {formatCurrencyWithCents((monthlyPayment * termMonths) - (vehiclePrice - downPayment - tradeInValue))}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
              
              <Box sx={{ mt: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  * This is an estimate for informational purposes only. Actual payment may vary based on taxes, fees, and other factors.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default PaymentCalculator;
