import React, { useState } from 'react';
import { Plus, Book, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';
import useLocalStorage from '../hooks/useLocalStorage';

const Subjects = () => {
    const [subjects, setSubjects] = useLocalStorage('subjects', [
        { id: 1, name: 'Mathematics', color: '#8b5cf6', goal: 'A+' },
        { id: 2, name: 'Physics', color: '#06b6d4', goal: 'B' }
    ]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newSubject, setNewSubject] = useState({ name: '', color: '#8b5cf6', goal: '' });

    const handleAddSubject = (e) => {
        e.preventDefault();
        setSubjects([...subjects, { ...newSubject, id: Date.now() }]);
        setIsModalOpen(false);
        setNewSubject({ name: '', color: '#8b5cf6', goal: '' });
    };

    const handleDeleteSubject = (id) => {
        if (window.confirm('Are you sure you want to delete this subject?')) {
            setSubjects(subjects.filter(s => s.id !== id));
        }
    };

    return (
        <div className="subjects fade-in">
            <header className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 className="section-title">Subjects</h1>
                    <p className="section-subtitle">Manage your courses and goals</p>
                </div>
                <button className="btn-primary" style={{ width: 'auto' }} onClick={() => setIsModalOpen(true)}>
                    <Plus size={20} style={{ marginRight: '8px' }} />
                    Add Subject
                </button>
            </header>

            <div className="subjects-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--spacing-lg)' }}>
                {subjects.map(subject => (
                    <div key={subject.id} className="glass-panel" style={{ padding: 'var(--spacing-lg)', borderTop: `4px solid ${subject.color}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-md)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Book size={20} color={subject.color} />
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>{subject.name}</h3>
                            </div>
                            <button
                                onClick={() => handleDeleteSubject(subject.id)}
                                style={{ background: 'transparent', color: 'var(--text-secondary)', padding: '4px' }}
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                        {subject.goal && (
                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: 'var(--spacing-sm)', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Target: </span>
                                <span style={{ fontWeight: 600 }}>{subject.goal}</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Subject">
                <form onSubmit={handleAddSubject}>
                    <div className="form-group">
                        <label className="form-label">Subject Name</label>
                        <input
                            type="text"
                            className="form-input"
                            value={newSubject.name}
                            onChange={e => setNewSubject({ ...newSubject, name: e.target.value })}
                            required
                            placeholder="e.g. History"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Color Code</label>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            {['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'].map(color => (
                                <div
                                    key={color}
                                    onClick={() => setNewSubject({ ...newSubject, color })}
                                    style={{
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '50%',
                                        background: color,
                                        cursor: 'pointer',
                                        border: newSubject.color === color ? '2px solid white' : '2px solid transparent'
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Target Grade / Goal (Optional)</label>
                        <input
                            type="text"
                            className="form-input"
                            value={newSubject.goal}
                            onChange={e => setNewSubject({ ...newSubject, goal: e.target.value })}
                            placeholder="e.g. A+"
                        />
                    </div>
                    <button type="submit" className="btn-primary">Add Subject</button>
                </form>
            </Modal>
        </div>
    );
};

export default Subjects;
