import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Award, Clock, AlertTriangle, PieChart as PieIcon } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, PieChart, Pie, Cell, Legend } from 'recharts';

const Reports = () => {
    const { user, api } = useContext(AuthContext);
    const [sessions, setSessions] = useState([]);
    const [pieData, setPieData] = useState([]);
    const [loading, setLoading] = useState(true);

    const COLORS = ['#3b82f6', '#ef4444', '#f59e0b', '#10b981', '#8b5cf6'];

    const getScoreColor = (score) => {
        if (score === null || score === undefined) return 'gray';
        if (score >= 80) return '#10b981';
        if (score >= 60) return '#3b82f6';
        if (score >= 40) return '#f59e0b';
        return '#ef4444';
    };

    useEffect(() => {
        const fetchSessions = async () => {
            try {
                const res = await api.get(`/session/user/${user.userId}`);
                // Only showing completed sessions
                const completed = res.data.filter(s => s.endTime).reverse();
                setSessions(completed);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchSessions();
    }, []);

    useEffect(() => {
        if (sessions.length === 0) return;
        const distCount = {
            'Entertainment': 0,
            'Social Media': 0,
            'Shopping': 0,
            'Utility/Email': 0,
            'Other': 0
        };

        const entK = ['youtube', 'netflix', 'prime', 'hulu', 'disney'];
        const socK = ['facebook', 'instagram', 'twitter', 'tiktok', 'reddit', 'snapchat'];
        const shopK = ['flipkart', 'myntra', 'ebay', 'amazon'];
        const utilK = ['mail', 'gmail', 'outlook', 'yahoo'];

        sessions.forEach(s => {
            if (s.activityLogs) {
                s.activityLogs.forEach(log => {
                    if (log.isDistraction) {
                        const app = log.appName.toLowerCase();
                        let cat = 'Other';
                        if (entK.some(k => app.includes(k))) cat = 'Entertainment';
                        else if (socK.some(k => app.includes(k))) cat = 'Social Media';
                        else if (shopK.some(k => app.includes(k))) cat = 'Shopping';
                        else if (utilK.some(k => app.includes(k))) cat = 'Utility/Email';
                        
                        distCount[cat] += 1;
                    }
                });
            }
        });

        const pie = Object.keys(distCount)
            .filter(k => distCount[k] > 0)
            .map(k => ({ name: k, value: distCount[k] }));
        
        setPieData(pie);
    }, [sessions]);

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading reports...</div>;

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
            <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Performance Reports</h1>

            {sessions.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No completed sessions available for reports.
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="glass-panel" style={{ padding: '1.5rem', height: '300px' }}>
                        <h3 style={{ marginTop: 0, marginBottom: '1rem', color: 'var(--text-secondary)' }}>Focus Trend</h3>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={[...sessions].reverse().map((s, i) => ({ name: `Session ${i + 1}`, score: s.focusScore ? Math.round(s.focusScore) : 0 }))}>
                                <defs>
                                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                                <Tooltip contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', border: 'none', borderRadius: '8px', color: 'white' }} />
                                <ReferenceLine y={80} stroke="#10b981" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'Excellent (80-100)', fill: '#10b981' }} />
                                <ReferenceLine y={60} stroke="#3b82f6" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'Good (60-80)', fill: '#3b82f6' }} />
                                <ReferenceLine y={40} stroke="#f59e0b" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'Warning (40-60)', fill: '#f59e0b' }} />
                                <ReferenceLine y={20} stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'Fully Distracted (<40)', fill: '#ef4444' }} />
                                <Area type="monotone" dataKey="score" stroke="var(--accent-primary)" fillOpacity={1} fill="url(#colorScore)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {pieData.length > 0 && (
                        <div className="glass-panel" style={{ padding: '1.5rem', height: '350px' }}>
                            <h3 style={{ marginTop: 0, marginBottom: '1rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <PieIcon size={18} /> Distraction Breakdown
                            </h3>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', border: 'none', borderRadius: '8px', color: 'white' }} />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    )}

                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        {sessions.map((session, i) => (
                        <div key={session.id} className="glass-panel" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', borderLeft: `4px solid ${getScoreColor(session.focusScore)}` }}>
                            
                            <div>
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                                    <Clock size={16} color="var(--accent-primary)" />
                                    Session {sessions.length - i}
                                </h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
                                    {new Date(session.startTime).toLocaleString()} - {new Date(session.endTime).toLocaleTimeString()}
                                </p>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem' }}>
                                <div>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>Planned</p>
                                    <p style={{ fontWeight: 600, margin: 0 }}>{session.plannedDuration} min</p>
                                </div>
                                <div style={{ borderLeft: '1px solid var(--glass-border)', paddingLeft: '1rem' }}>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>Focus Score</p>
                                    <p style={{ fontWeight: 700, fontSize: '1.2rem', margin: 0, color: getScoreColor(session.focusScore) }}>
                                        {session.focusScore ? Math.round(session.focusScore) : 0}%
                                    </p>
                                </div>
                            </div>
                        </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Reports;
