import AdminLayout from '../../layout/AdminLayout';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  CircularProgress,
} from '@mui/material';
import {
  Person,
  Group,
  Checklist,
  Add,
  Edit,
  BarChart,
  Class,
} from '@mui/icons-material';
import axios from 'axios';
import { useEffect, useState } from 'react';
import LiveClock from '../../components/LiveClock';

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalAttendanceRecords: 0,
    totalClasses: 0,
  });

 useEffect(() => {
  const fetchCounts = async () => {
    try {
      const [students, teachers, attendance, classes] = await Promise.all([
        axios.get('http://localhost:3000/api/admin/count/students', { withCredentials: true }),
        axios.get('http://localhost:3000/api/admin/count/teachers', { withCredentials: true }),
        axios.get('http://localhost:3000/api/admin/count/attendance', { withCredentials: true }),
        axios.get('http://localhost:3000/api/admin/count/classes', { withCredentials: true }),
      ]);

      setOverview({
        totalStudents: students.data.totalStudents,
        totalTeachers: teachers.data.totalTeachers,
        totalAttendanceRecords: attendance.data.totalAttendanceRecords,
        totalClasses: classes.data.totalClasses,
      });
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  fetchCounts();
}, []);


  if (loading) {
    return (
      <AdminLayout>
        <Box display="flex" justifyContent="center" alignItems="center" height="80vh">
          <CircularProgress />
        </Box>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <Box
        sx={{
          p: { xs: 2, md: 4 },
          backgroundColor: '#f5f7fa',
          maxHeight: '100vh',
          borderRadius: 4,
          boxShadow: 3,
        }}
      >
        <LiveClock />

        {/* Welcome Banner */}
        <Paper
          elevation={3}
          sx={{
            p: 4,
            mb: 4,
            background: 'linear-gradient(120deg, #d3eaf2, #ffffff)',
            borderRadius: 4,
            textAlign: 'center',
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 'bold',
              mb: 2,
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            🛠 Welcome, Admin!
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            Manage your system efficiently and securely!
          </Typography>
        </Paper>

        {/* Stats Cards */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
          <Grid container spacing={4} sx={{ maxWidth: '1000px' }}>
            <Grid item xs={12} md={3}>
              <Paper elevation={2} sx={cardStyle}>
                <Person sx={{ fontSize: 40, color: '#1976d2' }} />
                <Typography variant="h6" fontWeight="bold">Students</Typography>
                <Typography variant="h4" color="primary">
                  {overview.totalStudents}
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={3}>
              <Paper elevation={2} sx={cardStyle}>
                <Group sx={{ fontSize: 40, color: '#2e7d32' }} />
                <Typography variant="h6" fontWeight="bold">Teachers</Typography>
                <Typography variant="h4" color="secondary">
                  {overview.totalTeachers}
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={3}>
              <Paper elevation={2} sx={cardStyle}>
                <Checklist sx={{ fontSize: 40, color: '#ed6c02' }} />
                <Typography variant="h6" fontWeight="bold">Attendance</Typography>
                <Typography variant="h4" sx={{ color: '#ed6c02' }}>
                  {overview.totalAttendanceRecords}
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={3}>
              <Paper elevation={2} sx={cardStyle}>
                <Class sx={{ fontSize: 40, color: '#9c27b0' }} />
                <Typography variant="h6" fontWeight="bold">Classes</Typography>
                <Typography variant="h4" sx={{ color: '#9c27b0' }}>
                  {overview.totalClasses}
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        {/* Quick Actions */}
        <Box textAlign="center" mt={6}>
          <Typography variant="h6" fontWeight="bold" mb={3}>
            ⚙️ Admin Quick Actions
          </Typography>
          <Grid container spacing={3} justifyContent="center">
            <Grid item>
              <Button
                variant="contained"
                color="primary"
                startIcon={<Add />}
                href="/add-student"
              >
                Add Student
              </Button>
            </Grid>
            <Grid item>
              <Button
                variant="contained"
                color="secondary"
                startIcon={<Add />}
                href="/add-teacher"
              >
                Add Teacher
              </Button>
            </Grid>
           
            <Grid item>
              <Button
                variant="contained"
                sx={{ backgroundColor: '#4caf50', '&:hover': { backgroundColor: '#43a047' } }}
                startIcon={<BarChart />}
                href="/admin-report"
              >
                View Reports
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </AdminLayout>
  );
};

const cardStyle = {
  p: 3,
  textAlign: 'center',
  borderRadius: 3,
  backgroundColor: '#ffffff',
  transition: 'transform 0.2s',
  '&:hover': { transform: 'scale(1.02)' },
};

export default AdminDashboard;
