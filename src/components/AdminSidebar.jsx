import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar
} from '@mui/material';
import { Dashboard, School, BarChart } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';
import LogoutButton from './LogoutButton';

const menuItems = [
  { label: 'Dashboard', icon: <Dashboard />, path: '/admin' },
  { label: 'Add Teacher', icon: <School />, path: '/admin/teacher' },
  { label: 'Attendance Reports', icon: <BarChart />, path: '/admin/reports' },
];

const AdminSidebar = () => {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: 240,
        [`& .MuiDrawer-paper`]: {
          width: '240px',
          minHeight: '100vh',
          background: 'linear-gradient(to bottom, #bbdefb, #e3f2fd)',
          color: '#000',
          borderRight: '1px solid #ddd',
          padding: '1rem',
        },
      }}
    >
      <Toolbar />
      <img
        src="/logo.png"
        alt="App Logo"
        style={{ height: 150, margin: '1rem auto', display: 'block' }}
      />

      <List>
        {menuItems.map((item, index) => (
          <ListItem
            button
            key={index}
            component={NavLink}
            to={item.path}
            end={item.path === '/admin'} // 👈 this is the key fix
            style={({ isActive }) => ({
              backgroundColor: isActive ? '#f0f0f0' : 'transparent',
              fontWeight: isActive ? 'bold' : 'normal',
              borderRadius: '8px',
              marginBottom: '8px'
            })}
          >
            <ListItemIcon sx={{ color: '#000' }}>{item.icon}</ListItemIcon>
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{
                fontWeight: 'bold'
              }}
            />
          </ListItem>
        ))}
        <LogoutButton />
      </List>
    </Drawer>
  );
};

export default AdminSidebar;
