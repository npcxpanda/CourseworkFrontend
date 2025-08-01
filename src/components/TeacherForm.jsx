import { Box, TextField, Button } from '@mui/material';
import { useState } from 'react';
import axios from 'axios';

const TeacherForm = () => {
  const [teacher, setTeacher] = useState({
    name: '',
    email: '',
    password: '',
    contact_no: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!teacher.name) newErrors.name = 'Name is required';
    if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(teacher.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!teacher.password || teacher.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!/^(98|97)\d{8}$/.test(teacher.contact_no)) {
      newErrors.contact_no = 'Phone must start with 98 or 97 and be 10 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAdd = async () => {
    if (!validate()) return;

    try {
      setLoading(true);
      // Replace with your actual API endpoint
      const response = await axios.post('http://localhost:3000/api/teachers', teacher);

      alert('Teacher added successfully!');
      setTeacher({ name: '', email: '', password: '', contact_no: '' });
      setErrors({});

      // Optionally, you can emit an event or callback here to notify parent component
      // For example: onTeacherAdded(response.data);
    } catch (error) {
      alert('Failed to add teacher.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box mb={3}>
      <TextField
        fullWidth
        label="Teacher Name"
        value={teacher.name}
        onChange={(e) => setTeacher({ ...teacher, name: e.target.value })}
        error={!!errors.name}
        helperText={errors.name}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Email"
        value={teacher.email}
        onChange={(e) => setTeacher({ ...teacher, email: e.target.value })}
        error={!!errors.email}
        helperText={errors.email}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Password"
        type="password"
        value={teacher.password}
        onChange={(e) => setTeacher({ ...teacher, password: e.target.value })}
        error={!!errors.password}
        helperText={errors.password}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Contact No."
        value={teacher.contact_no}
        onChange={(e) => setTeacher({ ...teacher, contact_no: e.target.value })}
        error={!!errors.contact_no}
        helperText={errors.contact_no}
        sx={{ mb: 2 }}
      />

      <Button variant="contained" onClick={handleAdd} disabled={loading}>
        {loading ? 'Adding...' : 'Add Teacher'}
      </Button>
    </Box>
  );
};

export default TeacherForm;
