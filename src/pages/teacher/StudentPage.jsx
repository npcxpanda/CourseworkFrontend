import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Box,
  Button,
  Snackbar,
  Alert,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';

import TeacherLayout from '../../layout/TeacherLayout';
import StudentForm from '../../components/StudentForm';

const StudentPage = () => {
  const [students, setStudents] = useState([]);
  const [student, setStudent] = useState({
    name: '',
    email: '',
    contact_no: '',
    address: '',
    date_of_birth: '',
    class_id: ''
  });
  const [showForm, setShowForm] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/students', {
        withCredentials: true,
      });

      const normalized = response.data.map((s) => ({
        id: s.Student_ID,
        name: s.Name,
        email: s.Email,
        contact_no: s.contact_no,
        address: s.Address,
        date_of_birth: s.Date_of_Birth,
        class_id: s.Class_ID
      }));

      setStudents(normalized);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleAddStudent = async () => {
    try {
      await axios.post('http://localhost:3000/api/students', student, {
        withCredentials: true
      });

      setSnackbar({ open: true, message: 'Student added successfully!', severity: 'success' });
      setStudent({ name: '', email: '', contact_no: '', address: '', date_of_birth: '', class_id: '' });
      setShowForm(false);
      fetchStudents();
    } catch (error) {
      console.error('Add student error:', error);
      setSnackbar({ open: true, message: 'Failed to add student.', severity: 'error' });
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <TeacherLayout>
      <Box sx={{ px: 4, py: 3, fontFamily: 'Inter, sans-serif', backgroundColor: '#f9fafc', maxHeight: '100vh', borderRadius:4 }}>
        <Typography variant="h4" 
                    gutterBottom sx={{ fontWeight: 600, 
                    mb: 2, color: '#1e293b' }}>
          🎓 Student Management
        </Typography>

        <Button
          variant="contained"
          sx={{
            background: 'linear-gradient(to right, #3b82f6, #60a5fa)',
            mb: 3,
            
            px: 3,
            py: 1,
            borderRadius: 2,
            fontWeight: 600,
            textTransform: 'none',
            '&:hover': { background: 'linear-gradient(to right, #2563eb, #3b82f6)' }
          }}
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Close Form' : '➕ Add Student'}
        </Button>

        {showForm && (
          <StudentForm student={student} setStudent={setStudent} onAdd={handleAddStudent} />
        )}

        <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 3 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ background: 'linear-gradient(to right, #e0f2fe, #f1f5f9)' }}>
                {['Name', 'Email', 'Contact No.', 'Address', 'Date of Birth', 'Class'].map((head) => (
                  <TableCell key={head} sx={{ fontWeight: 700, fontSize: '1rem', color: '#1e293b' }}>
                    {head}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((s, index) => (
                <TableRow key={index} hover sx={{ backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                  <TableCell>{s.name || '-'}</TableCell>
                  <TableCell>{s.email || '-'}</TableCell>
                  <TableCell>{s.contact_no || '-'}</TableCell>
                  <TableCell>{s.address || '-'}</TableCell>
                  <TableCell>
                    {s.date_of_birth ? new Date(s.date_of_birth).toLocaleDateString() : '-'}
                  </TableCell>
                  <TableCell>{s.class_id ? `Class ${s.class_id}` : '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </TeacherLayout>
  );
};

export default StudentPage;
