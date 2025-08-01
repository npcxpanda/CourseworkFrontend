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
  Paper,
  Dialog,
  DialogTitle,
  DialogActions
} from '@mui/material';

import AdminLayout from '../../layout/AdminLayout';
import TeacherForm from '../../components/TeacherForm';

const TeacherPage = () => {
  const [teachers, setTeachers] = useState([]);
  const [teacher, setTeacher] = useState({
    name: '',
    email: '',
    password: '',
    contact_no: ''
  });
  const [showForm, setShowForm] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [confirmDialog, setConfirmDialog] = useState({ open: false, id: null });

  const fetchTeachers = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/teachers', {
        withCredentials: true
      });
      const normalized = res.data.map((t) => ({
        id: t.Teacher_ID,
        name: t.Name,
        email: t.Email,
        contact_no: t.contact_no
      }));
      setTeachers(normalized);
    } catch (error) {
      console.error('Error fetching teachers:', error);
    }
  };

  const handleAddTeacher = async () => {
    try {
      await axios.post('http://localhost:3000/api/teachers', teacher, {
        withCredentials: true
      });
      setSnackbar({ open: true, message: 'Teacher added successfully!', severity: 'success' });
      setTeacher({ name: '', email: '', password: '', contact_no: '' });
      setShowForm(false);
      fetchTeachers();
    } catch (error) {
      console.error('Add teacher error:', error);
      setSnackbar({ open: true, message: 'Failed to add teacher.', severity: 'error' });
    }
  };

  const handleDeleteTeacher = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/teachers/${id}`, {
        withCredentials: true
      });
      setSnackbar({ open: true, message: 'Teacher deleted!', severity: 'info' });
      fetchTeachers();
    } catch (error) {
      console.error('Delete error:', error);
      setSnackbar({ open: true, message: 'Failed to delete teacher.', severity: 'error' });
    }
    setConfirmDialog({ open: false, id: null });
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  return (
    <AdminLayout>
      <Box sx={{ px: 4, py: 3, fontFamily: 'Inter, sans-serif', backgroundColor: '#f9fafc', borderRadius: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 2, color: '#1e293b' }}>
          👨‍🏫 Teacher Management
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
          {showForm ? 'Close Form' : '➕ Add Teacher'}
        </Button>

        {showForm && (
          <TeacherForm teacher={teacher} setTeacher={setTeacher} onAdd={handleAddTeacher} />
        )}

        <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 3 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ background: 'linear-gradient(to right, #e0f2fe, #f1f5f9)' }}>
                <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Contact No</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {teachers.map((t, i) => (
                <TableRow key={i} hover sx={{ backgroundColor: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                  <TableCell>{t.name}</TableCell>
                  <TableCell>{t.email}</TableCell>
                  <TableCell>{t.contact_no}</TableCell>
                  <TableCell>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => setConfirmDialog({ open: true, id: t.id })}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Confirmation Dialog */}
        <Dialog
          open={confirmDialog.open}
          onClose={() => setConfirmDialog({ open: false, id: null })}
        >
          <DialogTitle>Are you sure you want to delete this teacher?</DialogTitle>
          <DialogActions>
            <Button onClick={() => setConfirmDialog({ open: false, id: null })} color="primary">
              Cancel
            </Button>
            <Button onClick={() => handleDeleteTeacher(confirmDialog.id)} color="error">
              Delete
            </Button>
          </DialogActions>
        </Dialog>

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
    </AdminLayout>
  );
};

export default TeacherPage;
