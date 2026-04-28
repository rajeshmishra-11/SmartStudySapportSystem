import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { NavLink } from 'react-router-dom';
import { BookOpen, LogOut, LayoutDashboard, FileText, Users } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav className="glass-panel" style={{ 
            borderRadius: '0', borderLeft: 'none', borderRight: 'none', borderTop: 'none', 
            padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            position: 'sticky', top: 0, zIndex: 100
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <BookOpen color="var(--accent-primary)" size={28} />
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }} className="gradient-text">Smart Study</h2>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    {user.role === 'student' && (
                        <>
                            <NavLink to="/dashboard" style={({isActive}) => ({
                                color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                                textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem',
                                transition: 'color 0.2s'
                            })}>
                                <LayoutDashboard size={18} /> Dashboard
                            </NavLink>
                            <NavLink to="/reports" style={({isActive}) => ({
                                color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                                textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem',
                                transition: 'color 0.2s'
                            })}>
                                <FileText size={18} /> Reports
                            </NavLink>
                        </>
                    )}
                    {user.role === 'teacher' && (
                        <NavLink to="/teacher-dashboard" style={({isActive}) => ({
                            color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                            textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem',
                            transition: 'color 0.2s'
                        })}>
                            <Users size={18} /> Students
                        </NavLink>
                    )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingLeft: '1.5rem', borderLeft: '1px solid var(--glass-border)' }}>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Welcome, <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{user.name}</span></span>
                    <button onClick={logout} className="btn btn-danger" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
