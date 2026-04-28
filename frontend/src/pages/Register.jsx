import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

const Register = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        const res = await register(formData.name, formData.email, formData.password, formData.role);
        if (res.success) {
            navigate('/'); 
        } else {
            setError(res.message);
        }
        setLoading(false);
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '2rem 0' }}>
            <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '400px' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'rgba(139, 92, 246, 0.2)', marginBottom: '1rem' }}>
                        <UserPlus size={32} color="var(--accent-secondary)" />
                    </div>
                    <h2 className="gradient-text">Create Account</h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Join the Smart Study System</p>
                </div>

                {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-container">
                        <label>Full Name</label>
                        <input type="text" name="name" className="input-field" placeholder="John Doe" required value={formData.name} onChange={handleChange} />
                    </div>
                    <div className="input-container">
                        <label>Email Address</label>
                        <input type="email" name="email" className="input-field" placeholder="test@abc.com" required value={formData.email} onChange={handleChange} />
                    </div>
                    <div className="input-container">
                        <label>Password</label>
                        <input type="password" name="password" className="input-field" placeholder="Create password" required value={formData.password} onChange={handleChange} />
                    </div>
                    <div className="input-container">
                        <label>I am a...</label>
                        <select name="role" className="input-field" value={formData.role} onChange={handleChange}>
                            <option value="student">Student</option>
                            <option value="teacher">Teacher</option>
                        </select>
                    </div>
                    
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--accent-secondary)', textDecoration: 'none' }}>Login here</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
