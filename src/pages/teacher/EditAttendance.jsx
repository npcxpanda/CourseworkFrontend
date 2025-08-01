import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  TextField,
  MenuItem,
  Box,
  Button,
  RadioGroup,
  Radio,
  FormControlLabel,
} from '@mui/material';
import axios from 'axios';
import TeacherLayout from '../../layout/TeacherLayout';

const EditAttendance = () => {
  const [classes, setClasses] = useState([]);
  const [classId, setClassId] = useState('');
  const [date, setDate] = useState('');
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/classes')
      .then(res => setClasses(res.data))
      .catch(err => console.error('Error fetching classes', err));
  }, []);

  const fetchStudentsAndAttendance = async () => {
    try {
      const studentRes = await axios.get(`http://localhost:3000/api/students?class_id=${classId}`);
      const attendanceRes = await axios.get(`http://localhost:3000/api/attendance/class/${classId}/date/${date}`);

      const studentData = studentRes.data;
      const attendanceData = attendanceRes.data;

      const merged = studentData.map(student => {
        const record = attendanceData.find(a => a.studentId === student.Student_ID);
        return {
          id: student.Student_ID,
          name: student.Name,
          status: record ? record.status : 'Present',
          leaveNote: record ? record.leaveNote || '' : '',
        };
      });
console.log('Student API Response:', studentRes.data);

      setStudents(merged);
    } catch (err) {
      console.error('Error fetching data', err);
      alert('Failed to load students or attendance.');
    }
  };

  const handleUpdate = async () => {
    try {
      await axios.post('http://localhost:3000/api/attendance/bulk-edit', {
        classId,
        date,
        records: students.map(({ id, status, leaveNote }) => ({
          studentId: id,
          status,
          leaveNote,
        })),
      });

      alert('Attendance updated successfully!');
    } catch (err) {
      console.error('Error updating attendance', err);
      alert('Failed to update.');
    }
  };

  return (
    <TeacherLayout>
 <Container maxWidth="md" sx={{px: 4, py: 3, fontFamily: 'Inter, sans-serif', backgroundColor: '#f9fafc', maxHeight: '100vh', borderRadius:4}}>
      <Typography variant="h4" 
                    gutterBottom sx={{ fontWeight: 600, 
                    mb: 2, color: '#1e293b'}}>
                    📋 Edit Class Attendance</Typography>

      <Box sx={{ mt: 2, mb: 3  }}>
        <TextField
          label="Select Class"
          select
          fullWidth
          value={classId}
          onChange={(e) => setClassId(e.target.value)}
          sx={{ mb: 2 }}
        >
          {classes.map(cls => (
            <MenuItem key={cls.Class_ID} value={cls.Class_ID}>
              {cls.Class_Name}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Date"
          type="date"
          fullWidth
          InputLabelProps={{ shrink: true }}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={fetchStudentsAndAttendance}
          disabled={!classId || !date}
        >
          Load Students
        </Button>
      </Box>

      {students.length > 0 && (
        <>
          {students.map((student, index) => (
            <Box key={student.id} sx={{ mb: 2, p: 2, border: '1px solid #ccc', borderRadius: 2 }}>
              <Typography variant="subtitle1">{student.name}</Typography>

              <RadioGroup
                row
                value={student.status}
                onChange={(e) => {
                  const updated = [...students];
                  updated[index].status = e.target.value;
                  if (e.target.value !== 'Absent') updated[index].leaveNote = '';
                  setStudents(updated);
                }}
              >
                <FormControlLabel value="Present" control={<Radio />} label="Present" />
                <FormControlLabel value="Absent" control={<Radio />} label="Absent" />
              </RadioGroup>

              {student.status === 'Absent' && (
                <TextField
                  label="Leave Note"
                  fullWidth
                  value={student.leaveNote}
                  onChange={(e) => {
                    const updated = [...students];
                    updated[index].leaveNote = e.target.value;
                    setStudents(updated);
                  }}
                />
              )}
            </Box>
          ))}

          <Button variant="contained" color="primary" onClick={handleUpdate}>
            Submit Attendance
          </Button>
        </>
      )}
    </Container>
    </TeacherLayout>
   
  );
};

export default EditAttendance;
