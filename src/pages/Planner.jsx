import React, { useState } from 'react';
import { Plus, Calendar as CalendarIcon, Clock, BookOpen } from 'lucide-react';
import Modal from '../components/Modal';
import useLocalStorage from '../hooks/useLocalStorage';

const Planner = () => {
    const [sessions, setSessions] = useLocalStorage('studySessions', []);
    const [subjects] = useLocalStorage('subjects', [
        { id: 1, name: 'Mathematics', color: '#8b5cf6' }, // Default subject for demo
        { id: 2, name: 'Physics', color: '#06b6d4' }
    ]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newSession, setNewSession] = useState({
        subjectId: '',
        date: new Date().toISOString().split('T')[0],
        duration: 60,
        notes: ''
    });

    const handleAddSession = (e) => {
        e.preventDefault();
        if (!newSession.subjectId) return;

        setSessions([...sessions, { ...newSession, id: Date.now() }]);
        setIsModalOpen(false);
        setNewSession({ ...newSession, notes: '' });
    };

    // Generate next 7 days
    const upcomingDays = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() + i);
        return date.toISOString().split('T')[0];
    });

    const getSessionsForDate = (date) => {
        return sessions.filter(s => s.date === date).sort((a, b) => b.id - a.id);
    };

    const getSubject = (id) => subjects.find(s => s.id === Number(id)) || subjects[0];

    return (
        <div className="planner fade-in">
            <header className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 className="section-title">Weekly Planner</h1>
                    <p className="section-subtitle">Organize your study schedule</p>
                </div>
                <button className="btn-primary" style={{ width: 'auto' }} onClick={() => setIsModalOpen(true)}>
                    <Plus size={20} style={{ marginRight: '8px' }} />
                    Add Session
                </button>
            </header>

            <div className="planner-grid">
                {upcomingDays.map(date => {
                    const daySessions = getSessionsForDate(date);
                    const dateObj = new Date(date);
                    const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
                    const dayNumber = dateObj.getDate();

                    return (
                        <div key={date} className="day-column glass-panel">
                            <div className="day-header">
                                <span className="day-name">{dayName}</span>
                                <span className="day-number">{dayNumber}</span>
                            </div>
                            <div className="day-sessions">
                                {daySessions.length === 0 ? (
                                    <div className="empty-slot">Free</div>
                                ) : (
                                    daySessions.map(session => {
                                        const subject = getSubject(session.subjectId);
                                        return (
                                            <div key={session.id} className="session-card" style={{ borderLeftColor: subject?.color }}>
                                                <div className="session-subject">{subject?.name}</div>
                                                <div className="session-time">
                                                    <Clock size={12} /> {session.duration}m
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Schedule Study Session">
                <form onSubmit={handleAddSession}>
                    <div className="form-group">
                        <label className="form-label">Subject</label>
                        <select
                            className="form-select"
                            value={newSession.subjectId}
                            onChange={e => setNewSession({ ...newSession, subjectId: e.target.value })}
                            required
                        >
                            <option value="">Select a subject</option>
                            {subjects.map(s => (
                                <option key={s.id} value={s.id}>{s.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Date</label>
                        <input
                            type="date"
                            className="form-input"
                            value={newSession.date}
                            onChange={e => setNewSession({ ...newSession, date: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Duration (minutes)</label>
                        <input
                            type="number"
                            className="form-input"
                            value={newSession.duration}
                            onChange={e => setNewSession({ ...newSession, duration: Number(e.target.value) })}
                            min="15"
                            step="15"
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary">Schedule Session</button>
                </form>
            </Modal>
        </div>
    );
};

export default Planner;
