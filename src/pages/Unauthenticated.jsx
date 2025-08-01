import React from 'react';
import { Button, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Unauthenticated = () => {
  const navigate = useNavigate();

  return (
    <Box textAlign="center" mt={10}>
      <Typography variant="h4" color="error" gutterBottom>
        🚫 Session Expired or Unauthorized
      </Typography>
      <Typography variant="body1" mb={3}>
        Please login again to continue.
      </Typography>
      <Button variant="contained" onClick={() => navigate('/')}>
        Go to Login
      </Button>
    </Box>
  );
};

export default Unauthenticated;
