import { Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar } from '@mui/material';
import { Dashboard, PersonAdd, AssignmentTurnedIn, BarChart, School, Edit } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';
import LogoutButton from './LogoutButton';

const menuItems = [
  { label: 'Dashboard', icon: <Dashboard />, path: '/teacher' },
  { label: 'Add Student', icon: <PersonAdd />, path: '/add-student' },
  { label: 'Mark Attendance', icon: <AssignmentTurnedIn />, path: '/mark-attendance' },
  { label: 'Reports', icon: <BarChart />, path: '/report' },
  { label: 'Edit Attendance', icon: <Edit />, path: '/edit-attendance' },
];

const Navbar = () => {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: 240,
        [`& .MuiDrawer-paper`]: {
          width: '240px',
    minHeight: '100vh',
    background: 'linear-gradient(to bottom, #bbdefb, #e3f2fd)', // replace with other gradients below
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
      style={{ height: 150 }} 
    />
      <List>
        {menuItems.map((item, index) => (
          <ListItem
            button
            key={index}
            component={NavLink}
            to={item.path}
            sx={{
              '&.active': { backgroundColor: '#f0f0f0', fontWeight: 'bold' },
            }}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{ fontWeight: 'bold' }}
            />
          </ListItem>
          
        ))}
        <LogoutButton/>
      </List>
    </Drawer>
  );
};

export default Navbar;
