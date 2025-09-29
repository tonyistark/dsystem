import React from 'react';
import {
  Paper,
  Grid,
  Box,
  Typography,
  Chip,
  LinearProgress,
  Rating,
  Alert,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
} from '@mui/icons-material';

interface InventoryStatsProps {
  stats: any;
}

export const InventoryStats: React.FC<InventoryStatsProps> = ({ stats }) => {
  return (
    <Paper sx={{ p: 2, borderRadius: 0, borderBottom: '1px solid #E5E7EB' }}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} md={2}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Inventory Management
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Real-time vehicle tracking & insights
          </Typography>
        </Grid>
        
        {/* Total Units */}
        <Grid item xs={6} sm={4} md={1.4}>
          <Box>
            <Typography variant="caption" sx={{ color: '#6B7280', fontSize: 10 }}>
              TOTAL UNITS
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1 }}>
              {stats.totalUnits.total}
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Chip label={`New: ${stats.totalUnits.new}`} size="small" sx={{ height: 18, fontSize: 10 }} />
              <Chip label={`Used: ${stats.totalUnits.used}`} size="small" sx={{ height: 18, fontSize: 10 }} />
            </Box>
          </Box>
        </Grid>
        
        {/* Total Value */}
        <Grid item xs={6} sm={4} md={1.4}>
          <Box>
            <Typography variant="caption" sx={{ color: '#6B7280', fontSize: 10 }}>
              TOTAL VALUE
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1 }}>
              ${(stats.totalValue / 1000000).toFixed(1)}M
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <TrendingUpIcon sx={{ fontSize: 14, color: '#10B981' }} />
              <Typography variant="caption" sx={{ color: '#10B981', fontSize: 11 }}>
                +8.2%
              </Typography>
            </Box>
          </Box>
        </Grid>
        
        {/* Days Supply */}
        <Grid item xs={6} sm={4} md={1.4}>
          <Box>
            <Typography variant="caption" sx={{ color: '#6B7280', fontSize: 10 }}>
              DAYS SUPPLY
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1 }}>
              {stats.daysSupply}
            </Typography>
            <LinearProgress 
              variant="determinate" 
              value={(stats.daysSupply / 90) * 100}
              sx={{ height: 4, mt: 0.5, bgcolor: '#E5E7EB' }}
            />
          </Box>
        </Grid>
        
        {/* Turn Rate */}
        <Grid item xs={6} sm={4} md={1.4}>
          <Box>
            <Typography variant="caption" sx={{ color: '#6B7280', fontSize: 10 }}>
              TURN RATE
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1 }}>
              {stats.turnRate.monthly}x
            </Typography>
            <Typography variant="caption" sx={{ color: '#6B7280', fontSize: 11 }}>
              Monthly
            </Typography>
          </Box>
        </Grid>
        
        {/* Average Days */}
        <Grid item xs={6} sm={4} md={1.4}>
          <Box>
            <Typography variant="caption" sx={{ color: '#6B7280', fontSize: 10 }}>
              AVG DAYS
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1 }}>
              {stats.avgDaysInventory}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <TrendingDownIcon sx={{ fontSize: 14, color: '#10B981' }} />
              <Typography variant="caption" sx={{ color: '#10B981', fontSize: 11 }}>
                -3 days
              </Typography>
            </Box>
          </Box>
        </Grid>
        
        {/* GPU */}
        <Grid item xs={6} sm={4} md={1.4}>
          <Box>
            <Typography variant="caption" sx={{ color: '#6B7280', fontSize: 10 }}>
              GPU
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1 }}>
              ${stats.grossProfitPerUnit.toLocaleString()}
            </Typography>
            <Rating value={4} readOnly size="small" sx={{ fontSize: 14 }} />
          </Box>
        </Grid>
        
        {/* Hot Opportunities */}
        <Grid item xs={12} sm={4} md={1.6}>
          <Alert severity="info" sx={{ py: 0.5, px: 1 }}>
            <Typography variant="caption" sx={{ fontWeight: 600 }}>
              {stats.hotOpportunities} Hot Opportunities
            </Typography>
          </Alert>
        </Grid>
      </Grid>
    </Paper>
  );
};
