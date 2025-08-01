import { Box, Toolbar } from '@mui/material';
import AdminSidebar from '../components/AdminSidebar'; // Make sure this path is correct

const AdminLayout = ({ children }) => {
  return (
    <Box sx={{ display: 'flex' }}>
      <AdminSidebar />

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

export default AdminLayout;
