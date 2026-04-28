import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Users, FileText, CheckCircle, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TeacherDashboard = () => {
    const { user, api } = useContext(AuthContext);
    const [students, setStudents] = useState([]);
    const [selectedStudentId, setSelectedStudentId] = useState(null);
    const [reports, setReports] = useState([]);
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const [stuRes, anaRes] = await Promise.all([
                    api.get('/teacher/students'),
                    api.get('/teacher/class-analytics')
                ]);
                setStudents(stuRes.data);
                setAnalytics(anaRes.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchStudents();
    }, []);

    const handleSelectStudent = async (studentId) => {
        setSelectedStudentId(studentId);
        try {
            const res = await api.get(`/session/user/${studentId}`);
            // Only completed
            setReports(res.data.filter(s => s.endTime).reverse());
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading teacher dashboard...</div>;

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Teacher Monitor</h1>

            {analytics && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
                    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Class Average Focus</div>
                        <div style={{ fontSize: '3.5rem', fontWeight: 800, color: analytics.averageFocusScore >= 80 ? 'var(--success)' : analytics.averageFocusScore >= 50 ? 'var(--warning)' : 'var(--danger)' }}>
                            {analytics.averageFocusScore ? Math.round(analytics.averageFocusScore) : 0}%
                        </div>
                    </div>
                    
                    <div className="glass-panel" style={{ padding: '1.5rem' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: 0, color: 'var(--danger)' }}>
                            <AlertTriangle /> At-Risk Students (&lt;40% Avg)
                        </h3>
                        {analytics.atRiskStudents && analytics.atRiskStudents.length > 0 ? (
                            <ul style={{ paddingLeft: '1.5rem', margin: 0, color: 'var(--text-secondary)' }}>
                                {analytics.atRiskStudents.map(student => (
                                    <li key={student.id} style={{ marginBottom: '0.5rem' }}>
                                        <button onClick={() => handleSelectStudent(student.id)} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', textDecoration: 'underline', cursor: 'pointer', fontSize: '1rem', padding: 0 }}>
                                            {student.name}
                                        </button> 
                                        <span style={{ marginLeft: '1rem', color: 'var(--danger)', fontWeight: 'bold' }}>({Math.round(student.averageScore)}%)</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p style={{ color: 'var(--success)', margin: 0 }}>No students are currently at risk. Great job!</p>
                        )}
                    </div>
                </div>
            )}

            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                {/* Students List */}
                <div style={{ flex: '0 0 350px' }}>
                    <div className="glass-panel" style={{ padding: '1.5rem' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                            <Users color="var(--accent-primary)" /> Students List
                        </h3>

                        {students.length === 0 ? (
                            <p style={{ color: 'var(--text-secondary)' }}>No students enrolled.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {students.map((stu) => (
                                    <button 
                                        key={stu.id} 
                                        onClick={() => handleSelectStudent(stu.id)}
                                        style={{
                                            textAlign: 'left',
                                            padding: '1rem',
                                            borderRadius: '8px',
                                            background: selectedStudentId === stu.id ? 'var(--accent-primary)' : 'rgba(255,255,255,0.05)',
                                            color: selectedStudentId === stu.id ? 'white' : 'var(--text-primary)',
                                            border: 'none',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        <div style={{ fontWeight: 600 }}>{stu.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: selectedStudentId === stu.id ? 'rgba(255,255,255,0.8)' : 'var(--text-secondary)' }}>ID: {stu.id} | {stu.email}</div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Reports View */}
                <div style={{ flex: '1' }}>
                    {selectedStudentId ? (
                        <div className="glass-panel" style={{ padding: '1.5rem' }}>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                                <FileText color="var(--accent-secondary)" /> Student Performance
                            </h3>
                            
                            {reports.length === 0 ? (
                                <p style={{ color: 'var(--text-secondary)' }}>No completed sessions found for this student.</p>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                    <div style={{ height: '300px' }}>
                                        <h4 style={{ marginTop: 0, marginBottom: '1rem', color: 'var(--text-secondary)' }}>Focus Trend</h4>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={[...reports].reverse().map((s, i) => ({ name: `Session ${i + 1}`, score: s.focusScore ? Math.round(s.focusScore) : 0 }))}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                                                <Tooltip contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', border: 'none', borderRadius: '8px', color: 'white' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                                <Bar dataKey="score" fill="var(--accent-secondary)" radius={[4, 4, 0, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>

                                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '1px solid var(--glass-border)', color: 'var(--text-secondary)' }}>
                                            <th style={{ padding: '1rem 0.5rem' }}>Date</th>
                                            <th style={{ padding: '1rem 0.5rem' }}>Planned Time</th>
                                            <th style={{ padding: '1rem 0.5rem' }}>Focus Score</th>
                                            <th style={{ padding: '1rem 0.5rem' }}>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reports.map(rep => (
                                            <tr key={rep.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                <td style={{ padding: '1rem 0.5rem' }}>{new Date(rep.startTime).toLocaleDateString()} {new Date(rep.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                                                <td style={{ padding: '1rem 0.5rem' }}>{rep.plannedDuration} min</td>
                                                <td style={{ padding: '1rem 0.5rem', fontWeight: 600, color: rep.focusScore >= 80 ? 'var(--success)' : rep.focusScore >= 50 ? 'var(--warning)' : 'var(--danger)' }}>
                                                    {rep.focusScore ? Math.round(rep.focusScore) : 0}%
                                                </td>
                                                <td style={{ padding: '1rem 0.5rem' }}>
                                                    {rep.focusScore >= 80 ? 'Excellent' : rep.focusScore >= 50 ? 'Needs Improvement' : 'Distracted'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            )}
                        </div>
                    ) : (
                        <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                            <CheckCircle size={48} color="rgba(255,255,255,0.1)" style={{ margin: '0 auto 1rem' }} />
                            <h3>Select a student to view reports</h3>
                            <p>Click on any student from the left panel to load their performance history.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;
