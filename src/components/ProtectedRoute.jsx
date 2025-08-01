import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { teacher, loading } = useAuth();

  if (loading) return null; // or a spinner

  return teacher ? children : <Navigate to="/unauthenticated" />;
};

export default ProtectedRoute;



// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const ProtectedRoute = ({ children }) => {
//   const { teacher, loading } = useAuth();

//   if (loading) return <p>Loading...</p>;
//   if (!teacher) return <Navigate to="/login" replace />;

//   return children;
// };

// export default ProtectedRoute;
