import React from 'react';
import { Clock, CheckSquare, BookOpen, TrendingUp } from 'lucide-react';
import SummaryCard from '../components/SummaryCard';
import useLocalStorage from '../hooks/useLocalStorage';

const Dashboard = () => {
    const [tasks] = useLocalStorage('tasks', []);
    const [subjects] = useLocalStorage('subjects', []);
    const [studySessions] = useLocalStorage('studySessions', []);

    // Calculate stats
    const pendingTasks = tasks.filter(t => !t.completed).length;
    const totalSubjects = subjects.length;

    // Calculate total study time today (in minutes)
    const today = new Date().toISOString().split('T')[0];
    const todaySessions = studySessions.filter(s => s.date === today);
    const studyMinutesToday = todaySessions.reduce((acc, curr) => acc + curr.duration, 0);

    const formatTime = (minutes) => {
        const h = Math.floor(minutes / 60);
        const m = minutes % 60;
        return `${h}h ${m}m`;
    };

    return (
        <div className="dashboard fade-in">
            <header className="section-header">
                <h1 className="section-title">Dashboard</h1>
                <p className="section-subtitle">Welcome back! Ready to focus?</p>
            </header>

            <div className="dashboard-grid">
                <SummaryCard
                    title="Study Time Today"
                    value={formatTime(studyMinutesToday)}
                    subtitle="Keep it up!"
                    icon={Clock}
                    color="var(--accent-primary)"
                />
                <SummaryCard
                    title="Pending Tasks"
                    value={pendingTasks}
                    subtitle="Tasks to complete"
                    icon={CheckSquare}
                    color="var(--accent-secondary)"
                />
                <SummaryCard
                    title="Active Subjects"
                    value={totalSubjects}
                    subtitle="Courses in progress"
                    icon={BookOpen}
                    color="#10b981"
                />
                <SummaryCard
                    title="Weekly Streak"
                    value="3 Days"
                    subtitle="Personal best: 5 days"
                    icon={TrendingUp}
                    color="#f59e0b"
                />
            </div>

            <section className="recent-activity">
                <h2 className="section-title">Recent Activity</h2>
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    <p>No recent activity yet. Start a study session!</p>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
