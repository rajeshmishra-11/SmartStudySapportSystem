import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Play, Settings, History, Star, Shield, Zap } from 'lucide-react';

const Dashboard = () => {
    const { user, api } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [sessions, setSessions] = useState([]);
    const [plannedDuration, setPlannedDuration] = useState(60);
    const [isPomodoro, setIsPomodoro] = useState(false);
    const [distractions, setDistractions] = useState('');
    const [loading, setLoading] = useState(true);
    const [fullUser, setFullUser] = useState(null);

    const getScoreColor = (score) => {
        if (score === null || score === undefined) return 'gray';
        if (score >= 80) return '#10b981';
        if (score >= 60) return '#3b82f6';
        if (score >= 40) return '#f59e0b';
        return '#ef4444';
    };

    const fetchData = async () => {
        try {
            const [sessRes, distRes, userRes] = await Promise.all([
                api.get(`/session/user/${user.userId}`),
                api.get(`/distraction/${user.userId}`),
                api.get(`/auth/me/${user.userId}`)
            ]);
            setSessions(sessRes.data);
            setDistractions(distRes.data.join(', '));
            setFullUser(userRes.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const startSession = async () => {
        try {
            const res = await api.post('/session/start', { userId: user.userId, plannedDuration });
            navigate(`/session/${res.data.id}`, { state: { isPomodoro } });
        } catch (error) {
            alert('Failed to start session');
        }
    };

    const updateDistractions = async () => {
        const apps = distractions.split(',').map(s => s.trim()).filter(s => s);
        try {
            await api.post('/distraction/set', { userId: user.userId, blockedApps: apps });
            alert('Distractions updated!');
        } catch (error) {
            alert('Failed to update distractions');
        }
    };

    const clearDistractions = async () => {
        if (!window.confirm('Are you sure you want to clear all distractions?')) return;
        try {
            await api.post('/distraction/set', { userId: user.userId, blockedApps: [] });
            setDistractions('');
            alert('Distractions cleared!');
        } catch (error) {
            alert('Failed to clear distractions');
        }
    };

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading dashboard...</div>;

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Overview</h1>
            
            {/* Gamification Top Bar */}
            {fullUser && (
                <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem 2rem', marginBottom: '2rem', borderTop: '4px solid var(--accent-primary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{ background: 'rgba(59, 130, 246, 0.15)', padding: '1rem', borderRadius: '50%' }}>
                            <Star size={32} color="var(--accent-primary)" />
                        </div>
                        <div>
                            <h2 style={{ margin: 0, fontSize: '1.8rem' }}>Lvl {Math.floor((fullUser.xp || 0) / 100) + 1}</h2>
                            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{fullUser.xp || 0} Total XP</p>
                        </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                        {fullUser.badges && fullUser.badges.map((b, i) => (
                            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', background: 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)', padding: '1.25rem 1.5rem', borderRadius: '12px', border: '1px solid rgba(255, 215, 0, 0.2)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)', position: 'relative', overflow: 'hidden', minWidth: '120px' }}>
                                <div style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', background: 'radial-gradient(circle at top, rgba(245,158,11,0.2) 0%, transparent 70%)', zIndex: 0 }}></div>
                                <Shield size={36} color="#fbbf24" style={{ zIndex: 1, filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.6))' }} />
                                <span style={{ fontSize: '0.85rem', fontWeight: 800, zIndex: 1, letterSpacing: '1px', textTransform: 'uppercase', color: '#fde68a', textAlign: 'center' }}>{b}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                
                {/* Start New Session */}
                <div className="glass-panel">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <Play color="var(--accent-primary)" />
                        <h3>Start Study Session</h3>
                    </div>
                    <div className="input-container">
                        <label>Planned Duration (Minutes)</label>
                        <input type="number" className="input-field" value={plannedDuration} onChange={(e) => setPlannedDuration(e.target.value)} min="5" />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <input type="checkbox" id="pomodoro" checked={isPomodoro} onChange={(e) => setIsPomodoro(e.target.checked)} style={{ width: '1.2rem', height: '1.2rem', accentColor: 'var(--accent-primary)' }} />
                        <label htmlFor="pomodoro" style={{ cursor: 'pointer', margin: 0 }}>Enable Pomodoro Technique (25m Focus / 5m Break)</label>
                    </div>
                    <button onClick={startSession} className="btn btn-primary" style={{ width: '100%' }}>Launch Focus Mode</button>
                </div>

                {/* Settings Block */}
                <div className="glass-panel">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <Settings color="var(--warning)" />
                        <h3>Distraction Rules</h3>
                    </div>
                    <div className="input-container">
                        <label>Distraction Box (comma separated keywords)</label>
                        <input type="text" className="input-field" value={distractions} onChange={(e) => setDistractions(e.target.value)} placeholder="e.g. youtube, instagram, mail" />
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                        <button onClick={updateDistractions} className="btn" style={{ flex: 1, background: 'rgba(255,255,255,0.1)', color: 'white' }}>Save Rules</button>
                        <button onClick={clearDistractions} className="btn" style={{ padding: '0.5rem 1rem', background: 'var(--danger)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Clear</button>
                    </div>
                </div>

                {/* Recent History Overview */}
                <div className="glass-panel">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <History color="var(--accent-secondary)" />
                        <h3>Recent Sessions</h3>
                    </div>
                    {sessions.length === 0 ? (
                        <p style={{ color: 'var(--text-secondary)' }}>No sessions yet. Start studying!</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {sessions.slice().reverse().slice(0, 3).map(s => (
                                <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                    <div>
                                        <div style={{ fontWeight: 600 }}>{s.plannedDuration} min</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{new Date(s.startTime).toLocaleDateString()}</div>
                                    </div>
                                    <div style={{ color: getScoreColor(s.focusScore), fontWeight: 700, fontSize: '1.2rem' }}>
                                        {s.focusScore !== null ? Math.round(s.focusScore) + '%' : 'N/A'}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
