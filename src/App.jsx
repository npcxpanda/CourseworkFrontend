import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login';
import StudentPage from './pages/teacher/StudentPage';
import TeacherPanel from './pages/teacher/TeacherPanel';
import TeacherPage from './pages/admin/TeacherPage';
import MarkAttendance from './pages/teacher/MarkAttendance';
import EditAttendance from './pages/teacher/EditAttendance';
import Reports from './pages/teacher/Reports';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Unauthenticated from './pages/Unauthenticated'; 
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminReports from './pages/admin/AdminReports';


function App() {
  
  return (
   
        <Routes>
          {/* Public */}
          <Route path="/" element={<Login />} />
          <Route path="/unauthenticated" element={<Unauthenticated />} />

          {/* Protected */}
          <Route element={<PrivateRoute />}>
            {/* Admin */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/teacher" element={<TeacherPage />} />
            <Route path="/admin/reports" element={<AdminReports />} />
            <Route path="/add-student" element={<StudentPage />} />

            {/* Teacher */}
            <Route path="/teacher" element={<TeacherPanel />} />
            <Route path="/mark-attendance" element={<MarkAttendance />} />
            <Route path="/edit-attendance" element={<EditAttendance />} />
            <Route path="/report" element={<Reports />} />
          </Route>

          {/* Catch-All */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
     
  );
}

export default App;
