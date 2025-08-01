import { useEffect, useState } from 'react';
import TeacherLayout from '../../layout/TeacherLayout';
import {
  Box, Typography, Grid, Paper, Button,
} from '@mui/material';
import {
  Person, Class, Checklist, Add, Edit, BarChart,
} from '@mui/icons-material';
import LiveClock from '../../components/LiveClock';
import axios from 'axios';

const TeacherPanel = () => {
  const [overview, setOverview] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalAttendanceRecords: 0,
    totalClasses: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [students, attendance, classes] = await Promise.all([
          axios.get('http://localhost:3000/api/admin/count/students', { withCredentials: true }),
          axios.get('http://localhost:3000/api/admin/count/attendance', { withCredentials: true }),
          axios.get('http://localhost:3000/api/admin/count/classes', { withCredentials: true }),
        ]);

        setOverview({
          totalStudents: students.data.totalStudents,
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

  return (
    <TeacherLayout>
      <Box sx={{ p: { xs: 2, md: 4 }, backgroundColor: '#fafbfc', maxHeight: '100vh', borderRadius: 4, boxShadow: 3 }}>
        <LiveClock />

        <Paper elevation={3} sx={{ p: 4, mb: 4, background: 'linear-gradient(120deg, #aecae6, #ffff)', borderRadius: 4, textAlign: 'center' }}>
          <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2, fontSize: { xs: '2rem', md: '2.5rem' } }}>
            👋 Welcome to Teacher Dashboard
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>
            Manage your students, classes, and attendance with ease!
          </Typography>
        </Paper>

        {/* Stats */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
          <Grid container spacing={4} sx={{ maxWidth: '1000px' }}>
            <Grid item xs={12} md={4}>
              <Paper elevation={2} sx={cardStyle}>
                <Person sx={{ fontSize: 40, color: '#1976d2' }} />
                <Typography variant="h6" fontWeight="bold">Total Students</Typography>
                <Typography variant="h4" color="primary">{overview.totalStudents}</Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper elevation={2} sx={cardStyle}>
                <Class sx={{ fontSize: 40, color: '#2e7d32' }} />
                <Typography variant="h6" fontWeight="bold">Total Classes</Typography>
                <Typography variant="h4" color="secondary">{overview.totalClasses}</Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper elevation={2} sx={cardStyle}>
                <Checklist sx={{ fontSize: 40, color: '#ed6c02' }} />
                <Typography variant="h6" fontWeight="bold">Total Attendance</Typography>
                <Typography variant="h4" sx={{ color: '#ed6c02' }}>{overview.totalAttendanceRecords}</Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        {/* Quick Actions */}
        <Box textAlign="center" mt={6}>
          <Typography variant="h6" fontWeight="bold" mb={3}>⚙️ Quick Actions</Typography>
          <Grid container spacing={3} justifyContent="center">
            <Grid item>
              <Button variant="contained" color="primary" startIcon={<Add />} href="/add-student">Add Student</Button>
            </Grid>
            <Grid item>
              <Button variant="contained" color="secondary" startIcon={<Checklist />} href="/mark-attendance">Mark Attendance</Button>
            </Grid>
            <Grid item>
              <Button variant="contained" sx={{ backgroundColor: '#ff9800', '&:hover': { backgroundColor: '#fb8c00' } }} startIcon={<Edit />} href="/edit-attendance">Edit Attendance</Button>
            </Grid>
            <Grid item>
              <Button variant="contained" sx={{ backgroundColor: '#4caf50', '&:hover': { backgroundColor: '#43a047' } }} startIcon={<BarChart />} href="/report">View Reports</Button>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </TeacherLayout>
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

export default TeacherPanel;
