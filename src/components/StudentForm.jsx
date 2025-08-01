import { useEffect, useState } from 'react';
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Snackbar,
  Alert,
  Typography,
  CircularProgress
} from '@mui/material';
import axios from 'axios';

const initialStudentState = {
  name: '',
  class_id: '',
  date_of_birth: '',
  address: '',
  contact_no: '',
  email: '',
};

const StudentForm = ({ onAdd }) => {
  const [student, setStudent] = useState(initialStudentState);
  const [classes, setClasses] = useState([]);
  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [loadingClasses, setLoadingClasses] = useState(true);

  useEffect(() => {
  const fetchClasses = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/classes', { withCredentials: true });
      setClasses(res.data || []);
    } catch (err) {
      console.error('Error fetching classes:', err);
      setClasses([]);
    } finally {
      setLoadingClasses(false);
    }
  };
  fetchClasses();
}, []);

  const validate = () => {
    const newErrors = {};
    if (!student.name.trim()) newErrors.name = 'Name is required';
    if (!student.class_id) newErrors.class_id = 'Class is required';
    if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(student.email)) newErrors.email = 'Invalid email';
    if (!/^(98|97)\d{8}$/.test(student.contact_no)) newErrors.contact_no = 'Must start with 98 or 97';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAdd = async () => {
    if (!validate()) return;
    try {
      const response = await axios.post('http://localhost:3000/api/students', student, {
        withCredentials: true,
      });

      if (response.status === 200 || response.status === 201) {
        setSnackbar({ open: true, message: '✅ Student added!', severity: 'success' });
        setStudent(initialStudentState);
        onAdd();
      }
    } catch (error) {
      const msg = error.response?.data?.error || 'Failed to add student';
      setSnackbar({ open: true, message: msg, severity: 'error' });
    }
  };

  return (
    <Box
      sx={{
        mb: 4,
        p: 4,
        borderRadius: 3,
        backgroundColor: '#f9fafb',
        border: '1px solid #e0e0e0',
        fontFamily: "'Inter', 'Roboto', sans-serif",
      }}
    >
      <Typography variant="h5" fontWeight="bold" mb={3}>
        📝 Add New Student
      </Typography>

      <TextField
        fullWidth
        label="Student Name"
        value={student.name}
        onChange={(e) => setStudent({ ...student, name: e.target.value })}
        error={!!errors.name}
        helperText={errors.name}
        sx={{ mb: 2 }}
      />

      {loadingClasses ? (
        <Box sx={{ mb: 2, textAlign: 'center' }}>
          <CircularProgress size={24} />
          <Typography variant="body2">Loading classes...</Typography>
        </Box>
      ) : (
        <TextField
  select
  fullWidth
  label="Class"
  value={student.class_id}
  onChange={(e) => setStudent({ ...student, class_id: e.target.value })}
  error={!!errors.class_id}
  helperText={errors.class_id}
  sx={{ mb: 2 }}
>
  {loadingClasses ? (
    <MenuItem disabled>Loading...</MenuItem>
  ) : (
    classes.map((cls) => (
      <MenuItem key={cls.Class_ID} value={cls.Class_ID}>
        {`Class ${cls.Class_Name}`}
      </MenuItem>
    ))
  )}
</TextField>
      )}

      <TextField
        fullWidth
        label="Date of Birth"
        type="date"
        InputLabelProps={{ shrink: true }}
        value={student.date_of_birth}
        onChange={(e) => setStudent({ ...student, date_of_birth: e.target.value })}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Address"
        value={student.address}
        onChange={(e) => setStudent({ ...student, address: e.target.value })}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Contact No."
        value={student.contact_no}
        onChange={(e) => setStudent({ ...student, contact_no: e.target.value })}
        error={!!errors.contact_no}
        helperText={errors.contact_no}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Email"
        value={student.email}
        onChange={(e) => setStudent({ ...student, email: e.target.value })}
        error={!!errors.email}
        helperText={errors.email}
        sx={{ mb: 3 }}
      />

      <Button
        variant="contained"
        color="primary"
        onClick={handleAdd}
        sx={{ textTransform: 'none', fontWeight: 'bold', fontSize: '16px' }}
      >
        ✅ Submit Student
      </Button>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default StudentForm;
