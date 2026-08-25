import { useState, useEffect } from 'react';
import TaskManager from './components/TaskManager';
import PomodoroTimer from './components/PomodoroTimer';
import HabitTracker from './components/HabitTracker';
import GoalSetting from './components/GoalSetting';
import ProductivityReport from './components/ProductivityReport';
import MotivationalQuotes from './components/MotivationalQuotes';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('productivity-tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('productivity-habits');
    return saved ? JSON.parse(saved) : [];
  });

  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('productivity-goals');
    return saved ? JSON.parse(saved) : [];
  });

  const [productivityData, setProductivityData] = useState(() => {
    const saved = localStorage.getItem('productivity-data');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState('dashboard');

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('productivity-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('productivity-habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('productivity-goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('productivity-data', JSON.stringify(productivityData));
  }, [productivityData]);

  const addProductivityData = (type, value) => {
    const newData = {
      id: Date.now(),
      type,
      value,
      date: new Date().toISOString()
    };
    setProductivityData(prev => [...prev, newData]);
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'tasks', label: 'Tasks', icon: '✓' },
    { id: 'pomodoro', label: 'Timer', icon: '🍅' },
    { id: 'habits', label: 'Habits', icon: '🎯' },
    { id: 'goals', label: 'Goals', icon: '⭐' },
    { id: 'report', label: 'Reports', icon: '📈' }
  ];

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>⚡ Productivity Dashboard</h1>
          <p className="tagline">Track your progress, build better habits, achieve your goals</p>
        </div>
        <MotivationalQuotes />
      </header>

      <nav className="app-nav">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="nav-icon">{tab.icon}</span>
            <span className="nav-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      <main className="app-main">
        {activeTab === 'dashboard' && (
          <div className="dashboard-grid">
            <div className="dashboard-left">
              <TaskManager tasks={tasks} setTasks={setTasks} addProductivityData={addProductivityData} />
              <PomodoroTimer addProductivityData={addProductivityData} />
            </div>
            <div className="dashboard-right">
              <HabitTracker habits={habits} setHabits={setHabits} addProductivityData={addProductivityData} />
              <GoalSetting goals={goals} setGoals={setGoals} addProductivityData={addProductivityData} />
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <TaskManager tasks={tasks} setTasks={setTasks} addProductivityData={addProductivityData} />
        )}

        {activeTab === 'pomodoro' && (
          <div className="single-component">
            <PomodoroTimer addProductivityData={addProductivityData} />
          </div>
        )}

        {activeTab === 'habits' && (
          <HabitTracker habits={habits} setHabits={setHabits} addProductivityData={addProductivityData} />
        )}

        {activeTab === 'goals' && (
          <GoalSetting goals={goals} setGoals={setGoals} addProductivityData={addProductivityData} />
        )}

        {activeTab === 'report' && (
          <ProductivityReport 
            productivityData={productivityData} 
            tasks={tasks} 
            habits={habits} 
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Built with React & Chart.js • Your data is stored locally</p>
      </footer>
    </div>
  );
}

export default App;
