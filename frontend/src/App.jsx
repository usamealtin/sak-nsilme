import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Tutorials from './pages/Tutorials';
import Developers from './pages/Developers';
import Login from './pages/Login';
import Register from './pages/Register';
import Lesson from './pages/Lesson';
import Quiz from './pages/Quiz';
import Dashboard from './pages/Dashboard';
import Account from './pages/Account';
import { AuthContext } from './context/AuthContext';

// A simple protected route component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-indigo-600 font-medium">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  return children;
};

// Placeholder removed, imported from './pages/Dashboard'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tutorials" element={<Tutorials />} />
      <Route path="/developers" element={<Developers />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route
        path="/account"
        element={
          <ProtectedRoute>
            <Account />
          </ProtectedRoute>
        }
      />
      <Route path="/lesson" element={<Lesson />} />
      <Route path="/quiz" element={<Quiz />} />
    </Routes>
  );
}

export default App;
