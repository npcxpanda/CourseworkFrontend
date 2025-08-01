import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  MenuItem,
  TextField,
  Button,
  Box,
  FormControl,
  InputLabel,
  Select,
  Radio,
  RadioGroup,
  FormControlLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import TeacherLayout from '../../layout/TeacherLayout';

const MarkAttendance = () => {
  const [classId, setClassId] = useState('');
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/classes');
        setClasses(response.data);
      } catch (error) {
        console.error('Error fetching classes:', error);
      }
    };
    fetchClasses();
  }, []);

  useEffect(() => {
    if (!classId) return;

    const fetchStudents = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/students?class_id=${classId}`);
        setStudents(response.data);
        setAttendance(
          response.data.map((student) => ({
            studentId: student.Student_ID,
            name: student.Name,
            status: 'Present',
            leaveNote: '',
          }))
        );
      } catch (error) {
        console.error('Error fetching students:', error);
      }
    };

    fetchStudents();
  }, [classId]);

  const handleChange = (index, field, value) => {
    const updated = [...attendance];
    updated[index][field] = value;
    setAttendance(updated);
  };

  const handleSubmit = async () => {
    try {
      for (const entry of attendance) {
        await axios.post('http://localhost:3000/api/attendance', {
          date,
          class_id: classId,
          student_id: entry.studentId,
          status: entry.status,
          note: entry.leaveNote || '',
        });
      }
      alert('Attendance submitted successfully.');
    } catch (error) {
      console.error('Error submitting attendance:', error);
      alert('Error submitting attendance.');
    }
  };

  return (
    <TeacherLayout>
      <Container maxWidth="md" sx={{ px: 4, py: 3, fontFamily: 'Inter, sans-serif', backgroundColor: '#f9fafc', maxHeight: '100vh', borderRadius:4 }}>
        <Typography variant="h4" 
                    gutterBottom sx={{ fontWeight: 600, 
                    mb: 2, color: '#1e293b'}}>
          📋 Mark Student Attendance
        </Typography>

        <Box
          sx={{
            background: 'linear-gradient(to right, #f7f8fc, #e0ecff)',
            p: 3,
            borderRadius: 2,
            boxShadow: 2,
            mb: 4,
          }}
        >
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Select Class</InputLabel>
            <Select
              value={classId}
              label="Select Class"
              onChange={(e) => setClassId(e.target.value)}
            >
              {classes.map((cls) => (
                <MenuItem key={cls.Class_ID} value={cls.Class_ID}>
                  Class {cls.Class_Name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            type="date"
            label="Date"
            InputLabelProps={{ shrink: true }}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            sx={{ mb: 3 }}
          />
        </Box>

        {attendance.length > 0 && (
          <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
            <Table>
              <TableHead sx={{ backgroundColor: '#1976d2' }}>
                <TableRow>
                  <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Student Name</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Attendance</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Leave Note</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {attendance.map((entry, index) => (
                  <TableRow key={entry.studentId}>
                    <TableCell>{entry.name}</TableCell>
                    <TableCell>
                      <RadioGroup
                        row
                        value={entry.status}
                        onChange={(e) => handleChange(index, 'status', e.target.value)}
                      >
                        <FormControlLabel
                          value="Present"
                          control={<Radio color="success" />}
                          label="Present"
                        />
                        <FormControlLabel
                          value="Absent"
                          control={<Radio color="error" />}
                          label="Absent"
                        />
                      </RadioGroup>
                    </TableCell>
                    <TableCell>
                      {entry.status === 'Absent' && (
                        <TextField
                          fullWidth
                          size="small"
                          placeholder="Enter reason"
                          value={entry.leaveNote}
                          onChange={(e) =>
                            handleChange(index, 'leaveNote', e.target.value)
                          }
                        />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {attendance.length > 0 && (
          <Box mt={4} display="flex" justifyContent="flex-end">
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={handleSubmit}
              sx={{
                px: 4,
                py: 1,
                borderRadius: '8px',
                fontWeight: 'bold',
                background: 'linear-gradient(to right, #1976d2, #42a5f5)',
              }}
            >
              ✅ Submit Attendance
            </Button>
          </Box>
        )}
      </Container>
    </TeacherLayout>
  );
};

export default MarkAttendance;
