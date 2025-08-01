import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  Box,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Paper,
} from '@mui/material';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import AdminLayout from '../../layout/AdminLayout';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const AdminReports = () => {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [chartData, setChartData] = useState(null);
  const [attendanceData, setAttendanceData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/classes')
      .then(res => {
        const data = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data.data)
          ? res.data.data
          : [];
        setClasses(data);
      })
      .catch(err => console.error('Error fetching classes', err));
  }, []);

  const handleGenerate = async () => {
    if (!selectedClass || !startDate || !endDate) {
      alert('Please select class and date range!');
      return;
    }

    try {
      const res = await axios.get('http://localhost:3000/api/attendance/report', {
        params: {
          classId: selectedClass,
          from: startDate,
          to: endDate
        }
      });

      const labels = res.data.map(entry => entry.studentName);
      const present = res.data.map(entry => entry.presentDays);
      const absent = res.data.map(entry => entry.absentDays);

      setChartData({
        labels,
        datasets: [
          {
            label: 'Present',
            data: present,
            backgroundColor: '#4caf50'
          },
          {
            label: 'Absent',
            data: absent,
            backgroundColor: '#f44336'
          }
        ]
      });

      setAttendanceData(res.data);
    } catch (error) {
      console.error('Error fetching attendance report', error);
      alert('Failed to generate report.');
    }
  };

  const handleExport = () => {
    if (!attendanceData.length) {
      alert('No data available to export. Please generate a report first.');
      return;
    }

    const csvHeader = 'Student Name,Present Days,Absent Days\n';
    const csvRows = attendanceData
      .map(entry =>
        `"${entry.studentName}",${entry.presentDays},${entry.absentDays}`
      )
      .join('\n');

    const csvContent = csvHeader + csvRows;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Attendance_Report_${selectedClass}_${startDate}_to_${endDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AdminLayout>
      <Box sx={{ px: 4, py: 3, fontFamily: 'Inter, sans-serif', backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
        <Container maxWidth="md">
          <Paper elevation={3} sx={{ p: 4, borderRadius: 4 }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 2, color: '#1e293b' }}>
              📊 Admin Attendance Reports
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, mb: 3 }}>
              <FormControl fullWidth sx={{ maxWidth: 300 }}>
                <InputLabel>Class</InputLabel>
                <Select
                  value={selectedClass}
                  label="Class"
                  onChange={(e) => setSelectedClass(e.target.value)}
                >
                  {Array.isArray(classes) && classes.map(cls => (
                    <MenuItem key={cls.Class_ID} value={cls.Class_ID}>
                      {cls.Class_Name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
                <TextField
                  type="date"
                  label="Start Date"
                  InputLabelProps={{ shrink: true }}
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  sx={{ minWidth: 200 }}
                />
                <TextField
                  type="date"
                  label="End Date"
                  InputLabelProps={{ shrink: true }}
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  sx={{ minWidth: 200 }}
                />
              </Box>

              <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                <Button
                  variant="contained"
                  onClick={handleGenerate}
                  sx={{ backgroundColor: '#1976d2', '&:hover': { backgroundColor: '#1565c0' } }}
                >
                  Generate Report
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleExport}
                  sx={{ color: '#1976d2', borderColor: '#1976d2' }}
                >
                  Export CSV
                </Button>
              </Box>
            </Box>

            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 500, mb: 2 }}>
                Attendance Summary
              </Typography>
              {chartData ? (
                <Box sx={{ height: 400 }}>
                  <Bar
                    data={chartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: {
                          beginAtZero: true,
                          ticks: {
                            stepSize: 1,
                          }
                        }
                      }
                    }}
                  />
                </Box>
              ) : (
                <Typography variant="body1" sx={{ mt: 2 }}>
                  No data to display. Please generate a report.
                </Typography>
              )}
            </Box>
          </Paper>
        </Container>
      </Box>
    </AdminLayout>
  );
};

export default AdminReports;
