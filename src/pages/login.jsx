import React, { useState } from 'react';
import {
  TextField, Button, Typography, Box, Paper, Grid, IconButton,
  InputAdornment, Alert, Link
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  
  const handleTogglePassword = () => setShowPassword(prev => !prev);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post('http://localhost:3000/api/teachers/login', formData, {
        withCredentials: true,
      });

      const teacher = res.data.teacher;

      sessionStorage.setItem('teacher', JSON.stringify(teacher));
      const expiry = Date.now() + 15 * 60 * 1000;
      sessionStorage.setItem('sessionExpiry', expiry);

      console.log('✅ Logged in:', teacher);

      // Redirect based on role
      if (teacher.role === 'admin') {
        navigate('/admin');
      } else {
        console.log("Navigating to teacher page")
        navigate('/teacher');
      }

    } catch (err) {
      console.error('Login Error:', err);
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    }
  };

  return (
    <Grid container sx={{ height: '100vh', background: 'linear-gradient(135deg, #f3e8ff 0%, #e1f0ff 100%)', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      <Grid item xs={12} md={5}>
        <Paper elevation={4} sx={{ p: 5, borderRadius: 4 }}>
          <Typography variant="h5" align="center" color="primary" fontWeight="bold" mb={3}>Teacher Login</Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              label="Email"
              name="email"
              fullWidth
              variant="outlined"
              value={formData.email}
              onChange={handleChange}
              margin="dense"
              sx={{ mb: 2 }}
            />
            <TextField
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              fullWidth
              variant="outlined"
              value={formData.password}
              onChange={handleChange}
              margin="dense"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleTogglePassword}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}

            <Box mt={2} textAlign="right">
              <Link href="#">Forgot Password?</Link>
            </Box>

            <Button
              fullWidth
              type="submit"
              variant="contained"
              sx={{ mt: 3, py: 1.5, fontWeight: 'bold', borderRadius: 3 }}
            >
              Log In
            </Button>
          </form>
        </Paper>
      </Grid>

      <Grid item xs={12} md={6} sx={{ textAlign: 'center', p: 4 }}>
        <img src="Student.png" alt="Attendance System" style={{ maxWidth: '350px' }} />
        <Typography variant="h4" fontWeight="bold" mt={2} color="primary">Student Attendance System</Typography>
        <Typography variant="body1" color="text.secondary">Manage and track attendance with ease.</Typography>
      </Grid>
    </Grid>
  );
};

export default Login;
