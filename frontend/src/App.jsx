import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Session from './pages/Session';
import Reports from './pages/Reports';
import TeacherDashboard from './pages/TeacherDashboard';
import Navbar from './components/Navbar';

const ProtectedRoute = ({ children, allowedRole }) => {
    const { user, loading } = React.useContext(AuthContext);
    
    if (loading) return <div className="glass-panel animate-fade-in" style={{margin: '20vh auto', width: '200px'}}>Loading...</div>;
    
    if (!user) return <Navigate to="/login" replace />;
    
    // Convert backend role e.g. "student" to strictly lowercase to match
    if (allowedRole && user.role.toLowerCase() !== allowedRole.toLowerCase()) {
        return <Navigate to={user.role.toLowerCase() === 'teacher' ? "/teacher-dashboard" : "/dashboard"} replace />;
    }
    
    return children;
};

function AppContent() {
    const { user } = React.useContext(AuthContext);

    return (
        <div className="app-container">
            {user && <Navbar />}
            <main>
                <Routes>
                    <Route path="/login" element={!user ? <Login /> : <Navigate to={user.role.toLowerCase() === 'teacher' ? "/teacher-dashboard" : "/dashboard"} replace />} />
                    <Route path="/register" element={!user ? <Register /> : <Navigate to="/" replace />} />
                    
                    <Route path="/dashboard" element={<ProtectedRoute allowedRole="student"><Dashboard /></ProtectedRoute>} />
                    <Route path="/session/:id" element={<ProtectedRoute allowedRole="student"><Session /></ProtectedRoute>} />
                    <Route path="/reports" element={<ProtectedRoute allowedRole="student"><Reports /></ProtectedRoute>} />
                    
                    <Route path="/teacher-dashboard" element={<ProtectedRoute allowedRole="teacher"><TeacherDashboard /></ProtectedRoute>} />
                    <Route path="/" element={<Navigate to="/login" replace />} />
                </Routes>
            </main>
        </div>
    );
}

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <AppContent />
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
