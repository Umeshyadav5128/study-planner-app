import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Calendar, BookOpen, Timer } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { path: '/', label: 'Overview', icon: LayoutDashboard },
        { path: '/planner', label: 'Planner', icon: Calendar },
        { path: '/subjects', label: 'Subjects', icon: BookOpen },
        { path: '/timer', label: 'Focus', icon: Timer },
    ];

    return (
        <aside className="sidebar glass-panel">
            <div className="logo-container">
                <h2>StudyPlan</h2>
            </div>
            <nav className="nav-menu">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `nav-item ${isActive ? 'active' : ''}`
                        }
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
