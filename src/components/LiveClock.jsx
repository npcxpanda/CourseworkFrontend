import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';

const LiveClock = () => {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleString());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleString());
    }, 1000); // update every second

    return () => clearInterval(timer); // cleanup on unmount
  }, []);

  return (
    <Box sx={{ textAlign: 'right', mb: 2 }}>
      <Typography
        variant="body1"
        sx={{
          fontWeight: 'bold',
          fontSize: '1rem',
          color: 'text.secondary',
        }}
      >
        {currentTime}
      </Typography>
    </Box>
  );
};

export default LiveClock;
