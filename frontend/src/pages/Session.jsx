import React, { useState, useEffect, useContext, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Play, Square, Coffee, AlertTriangle, ShieldOff, CheckCircle } from 'lucide-react';

const Session = () => {
    const { id } = useParams();
    const { user, api } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const isPomodoro = location.state?.isPomodoro || false;

    const [sessionData, setSessionData] = useState(null);
    const [secondsElapsed, setSecondsElapsed] = useState(0);
    const [phase, setPhase] = useState('FOCUS');

    // Live distraction state
    const [distractions, setDistractions] = useState([]);
    const knownIdsRef = useRef(new Set());

    useEffect(() => {
        // Fetch session data
        const loadSession = async () => {
            try {
                const res = await api.get(`/session/user/${user.userId}`);
                const current = res.data.find(s => s.id === parseInt(id));
                if (current) {
                    setSessionData(current);
                    if (current.endTime) {
                        navigate('/dashboard'); // already ended
                    } else {
                        // Set flags for Chrome Extension mapping
                        localStorage.setItem('sessionActive', 'true');
                        localStorage.setItem('sessionId', id);
                        localStorage.setItem('userId', user.userId);
                        try {
                            const distRes = await api.get(`/distraction/${user.userId}`);
                            localStorage.setItem('blockedApps', JSON.stringify(distRes.data));
                        } catch (err) {}
                    }
                }
            } catch (err) {
                console.error(err);
            }
        };
        loadSession();

        const timer = setInterval(() => {
            setSecondsElapsed(prev => prev + 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [id, user.userId]);

    // Poll backend every 5 seconds for live distraction logs
    useEffect(() => {
        const pollDistractions = async () => {
            try {
                const res = await api.get(`/activity/session/${id}`);
                const newItems = res.data.filter(log => {
                    if (log.isDistraction && !knownIdsRef.current.has(log.id)) {
                        knownIdsRef.current.add(log.id);
                        return true;
                    }
                    return false;
                });
                if (newItems.length > 0) {
                    setDistractions(prev => [
                        ...newItems.map(log => ({
                            id: log.id,
                            appName: log.appName,
                            time: new Date(log.startTime).toLocaleTimeString()
                        })),
                        ...prev
                    ]);
                }
            } catch (err) {
                // silently ignore polling errors
            }
        };

        // Initial poll + interval
        pollDistractions();
        const pollInterval = setInterval(pollDistractions, 5000);
        return () => clearInterval(pollInterval);
    }, [id]);

    useEffect(() => {
        if (!isPomodoro) return;
        const cycleLength = 30 * 60;
        const currentMod = secondsElapsed % cycleLength;
        const newPhase = currentMod < (25 * 60) ? 'FOCUS' : 'BREAK';
        
        if (newPhase !== phase && !sessionData?.endTime) {
            setPhase(newPhase);
            if (newPhase === 'BREAK') {
                localStorage.setItem('sessionActive', 'false');
            } else {
                localStorage.setItem('sessionActive', 'true');
            }
        }
    }, [secondsElapsed, isPomodoro, phase, sessionData]);

    const endSession = async () => {
        try {
            await api.post('/session/end', { sessionId: id });
            localStorage.removeItem('sessionActive');
            localStorage.removeItem('sessionId');
            localStorage.removeItem('userId');
            localStorage.removeItem('blockedApps');
            navigate('/reports');
        } catch (error) {
            alert('Failed to end session');
        }
    };

    const formatTime = (totalSeconds) => {
        const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
        const s = (totalSeconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    if (!sessionData) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading session...</div>;

    let displaySeconds = secondsElapsed;
    if (isPomodoro) {
        const currentMod = secondsElapsed % (30 * 60);
        displaySeconds = currentMod < (25 * 60) ? (25 * 60) - currentMod : (30 * 60) - currentMod;
    }

    const focusColor = phase === 'BREAK' ? '#3b82f6' : '#10b981';

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Timer Card */}
            <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <div style={{ display: 'inline-block', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '200px', height: '200px', borderRadius: '50%', background: phase === 'BREAK' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(16, 185, 129, 0.1)', zIndex: 0 }}></div>
                    {phase === 'BREAK' ? <Coffee size={40} color="#3b82f6" style={{position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)'}} /> : null}
                    <h1 style={{ fontSize: '5rem', position: 'relative', zIndex: 1, margin: 0, color: phase === 'BREAK' ? '#3b82f6' : 'inherit' }} className={phase === 'BREAK' ? '' : 'gradient-text'}>{formatTime(displaySeconds)}</h1>
                </div>
                {isPomodoro && (
                    <div style={{ marginTop: '1rem', marginBottom: '1rem', color: focusColor, fontWeight: 600, fontSize: '1.2rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
                        {phase === 'BREAK' ? 'Break Phase (Distractions Unblocked)' : 'Focus Phase (Distractions Blocked)'}
                    </div>
                )}
                {!isPomodoro && (
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Planned Duration: {sessionData.plannedDuration} min</p>
                )}

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                    <button onClick={endSession} className="btn btn-danger" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                        <Square size={20} /> End Focus Session
                    </button>
                </div>
            </div>

            {/* Live Distraction Feed */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <AlertTriangle size={20} color="#f59e0b" />
                    <h3 style={{ margin: 0 }}>Live Distraction Feed</h3>
                    {distractions.length > 0 && (
                        <span style={{
                            background: '#ef4444',
                            color: 'white',
                            borderRadius: '999px',
                            padding: '2px 10px',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            marginLeft: 'auto'
                        }}>
                            {distractions.length} detected
                        </span>
                    )}
                </div>

                {distractions.length === 0 ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#10b981', padding: '1rem', background: 'rgba(16,185,129,0.08)', borderRadius: '8px' }}>
                        <CheckCircle size={20} />
                        <span style={{ fontWeight: 500 }}>No distractions detected — stay focused! 🎯</span>
                        <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Checking every 5s…</span>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '240px', overflowY: 'auto' }}>
                        {distractions.map((d) => (
                            <div key={d.id} style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem 1rem',
                                background: 'rgba(239,68,68,0.08)',
                                borderRadius: '8px',
                                border: '1px solid rgba(239,68,68,0.2)',
                                animation: 'fadeIn 0.3s ease'
                            }}>
                                <ShieldOff size={16} color="#ef4444" style={{ flexShrink: 0 }} />
                                <span style={{ fontWeight: 600, color: '#f87171' }}>{d.appName}</span>
                                <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{d.time}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Session;
