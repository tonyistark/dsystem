import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';

const ApplicationDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>Application Detail</Typography>
      <Typography>Application ID: {id}</Typography>
      <Typography>Application details will be displayed here</Typography>
      <Button 
        variant="outlined" 
        onClick={() => navigate('/applications')}
        sx={{ mt: 2 }}
      >
        Back to Applications
      </Button>
    </Box>
  );
};

export default ApplicationDetail;
