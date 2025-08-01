import { Box, Toolbar } from '@mui/material';
import Navbar from '../components/Navbar';

const TeacherLayout = ({ children }) => {
  return (
    <Box sx={{ display: 'flex' }}>
      <Navbar />
      
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

export default TeacherLayout;
