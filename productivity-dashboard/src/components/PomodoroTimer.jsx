import { useState, useEffect } from 'react';
import './PomodoroTimer.css';

const PomodoroTimer = ({ addProductivityData }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState('pomodoro');
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  const modes = {
    pomodoro: { time: 25 * 60, label: 'Focus Time', color: '#667eea' },
    shortBreak: { time: 5 * 60, label: 'Short Break', color: '#2ecc71' },
    longBreak: { time: 15 * 60, label: 'Long Break', color: '#3498db' }
  };

  useEffect(() => {
    let interval = null;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      
      if (mode === 'pomodoro') {
        const newSessions = sessionsCompleted + 1;
        setSessionsCompleted(newSessions);
        addProductivityData('pomodoro', 1);
        
        // Auto-switch to break after every pomodoro
        if (newSessions % 4 === 0) {
          setMode('longBreak');
          setTimeLeft(modes.longBreak.time);
        } else {
          setMode('shortBreak');
          setTimeLeft(modes.shortBreak.time);
        }
      } else {
        setMode('pomodoro');
        setTimeLeft(modes.pomodoro.time);
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode, sessionsCompleted, addProductivityData]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(modes[mode].time);
  };

  const changeMode = (newMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(modes[newMode].time);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((modes[mode].time - timeLeft) / modes[mode].time) * 100;
  const circleColor = modes[mode].color;

  return (
    <div className="pomodoro-timer">
      <h2>🍅 Pomodoro Timer</h2>
      
      <div className="mode-selector">
        <button 
          className={`mode-btn ${mode === 'pomodoro' ? 'active' : ''}`}
          onClick={() => changeMode('pomodoro')}
          style={{ '--active-color': modes.pomodoro.color }}
        >
          Focus
        </button>
        <button 
          className={`mode-btn ${mode === 'shortBreak' ? 'active' : ''}`}
          onClick={() => changeMode('shortBreak')}
          style={{ '--active-color': modes.shortBreak.color }}
        >
          Short Break
        </button>
        <button 
          className={`mode-btn ${mode === 'longBreak' ? 'active' : ''}`}
          onClick={() => changeMode('longBreak')}
          style={{ '--active-color': modes.longBreak.color }}
        >
          Long Break
        </button>
      </div>

      <div className="timer-display">
        <div className="progress-circle" style={{ '--circle-color': circleColor }}>
          <svg viewBox="0 0 100 100">
            <circle
              className="circle-bg"
              cx="50"
              cy="50"
              r="45"
            />
            <circle
              className="circle-progress"
              cx="50"
              cy="50"
              r="45"
              style={{
                strokeDashoffset: 283 - (283 * progress) / 100,
                stroke: circleColor
              }}
            />
          </svg>
          <div className="time-text">{formatTime(timeLeft)}</div>
        </div>
        
        <p className="mode-label">{modes[mode].label}</p>
      </div>

      <div className="timer-controls">
        <button 
          className={`control-btn ${isRunning ? 'pause' : 'play'}`}
          onClick={toggleTimer}
        >
          {isRunning ? '⏸️ Pause' : '▶️ Start'}
        </button>
        <button className="control-btn reset" onClick={resetTimer}>
          🔄 Reset
        </button>
      </div>

      <div className="sessions-info">
        <p>Sessions completed today: <strong>{sessionsCompleted}</strong></p>
        {sessionsCompleted > 0 && (
          <p className="motivation">
            {sessionsCompleted === 1 && "🎉 Great start! Keep going!"}
            {sessionsCompleted === 2 && "🔥 You're on fire!"}
            {sessionsCompleted === 3 && "💪 Amazing momentum!"}
            {sessionsCompleted >= 4 && "🏆 Productivity master!"}
          </p>
        )}
      </div>
    </div>
  );
};

export default PomodoroTimer;
