import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain, Zap } from 'lucide-react';

const Timer = () => {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('focus'); // focus, shortBreak, longBreak

    const timerRef = useRef(null);

    const modes = {
        focus: { time: 25 * 60, label: 'Focus Time', color: 'var(--accent-primary)', icon: Brain },
        shortBreak: { time: 5 * 60, label: 'Short Break', color: 'var(--success)', icon: Coffee },
        longBreak: { time: 15 * 60, label: 'Long Break', color: 'var(--accent-secondary)', icon: Zap },
    };

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            if (timerRef.current) clearInterval(timerRef.current);
            // Play sound or notification here
        }

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isActive, timeLeft]);

    const toggleTimer = () => setIsActive(!isActive);

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(modes[mode].time);
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setIsActive(false);
        setTimeLeft(modes[newMode].time);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const calculateProgress = () => {
        const totalTime = modes[mode].time;
        const progress = ((totalTime - timeLeft) / totalTime) * 100;
        return progress;
    };

    const CurrentIcon = modes[mode].icon;

    return (
        <div className="timer-page fade-in">
            <header className="section-header" style={{ textAlign: 'center' }}>
                <h1 className="section-title">Focus Timer</h1>
                <p className="section-subtitle">Stay productive with the Pomodoro technique</p>
            </header>

            <div className="timer-container glass-panel">
                <div className="mode-selector">
                    {Object.keys(modes).map((m) => (
                        <button
                            key={m}
                            className={`mode-btn ${mode === m ? 'active' : ''}`}
                            onClick={() => switchMode(m)}
                            style={mode === m ? { backgroundColor: modes[m].color, color: 'white' } : {}}
                        >
                            {modes[m].label}
                        </button>
                    ))}
                </div>

                <div className="timer-display">
                    <div className="circular-progress" style={{
                        background: `conic-gradient(${modes[mode].color} ${calculateProgress()}%, transparent 0)`
                    }}>
                        <div className="inner-circle">
                            <CurrentIcon size={48} color={modes[mode].color} style={{ marginBottom: '1rem', opacity: 0.8 }} />
                            <span className="time-text">{formatTime(timeLeft)}</span>
                            <span className="status-text">{isActive ? 'Running' : 'Paused'}</span>
                        </div>
                    </div>
                </div>

                <div className="controls">
                    <button
                        className="control-btn main-btn"
                        onClick={toggleTimer}
                        style={{ backgroundColor: modes[mode].color }}
                    >
                        {isActive ? <Pause size={32} /> : <Play size={32} style={{ marginLeft: '4px' }} />}
                    </button>
                    <button className="control-btn reset-btn" onClick={resetTimer}>
                        <RotateCcw size={24} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Timer;
