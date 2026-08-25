import { useState, useEffect } from 'react';
import './GoalSetting.css';

const GoalSetting = ({ goals, setGoals, addProductivityData }) => {
  const [newGoal, setNewGoal] = useState('');
  const [goalCategory, setGoalCategory] = useState('personal');

  const categories = {
    personal: { label: 'Personal', color: '#667eea' },
    professional: { label: 'Professional', color: '#2ecc71' },
    health: { label: 'Health', color: '#ff6b6b' },
    learning: { label: 'Learning', color: '#f39c12' }
  };

  const addGoal = (e) => {
    e.preventDefault();
    if (!newGoal.trim()) return;

    const goal = {
      id: Date.now(),
      text: newGoal,
      category: goalCategory,
      completed: false,
      progress: 0,
      targetProgress: 100,
      createdAt: new Date().toISOString()
    };

    setGoals([...goals, goal]);
    setNewGoal('');
  };

  const updateGoalProgress = (id, newProgress) => {
    const updatedGoals = goals.map(goal =>
      goal.id === id ? { ...goal, progress: Math.min(100, Math.max(0, newProgress)) } : goal
    );
    setGoals(updatedGoals);

    // Track productivity when reaching milestones
    const goal = goals.find(g => g.id === id);
    if (goal && Math.floor(newProgress / 25) > Math.floor(goal.progress / 25)) {
      addProductivityData('goal', 1);
    }
  };

  const toggleGoal = (id) => {
    const updatedGoals = goals.map(goal =>
      goal.id === id ? { ...goal, completed: !goal.completed, progress: !goal.completed ? 100 : goal.progress } : goal
    );
    setGoals(updatedGoals);
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const getProgressColor = (progress) => {
    if (progress >= 75) return '#2ecc71';
    if (progress >= 50) return '#f39c12';
    if (progress >= 25) return '#667eea';
    return '#e0e0e0';
  };

  const completedGoals = goals.filter(g => g.completed).length;
  const totalGoals = goals.length;

  return (
    <div className="goal-setting">
      <h2>🎯 Goal Setting</h2>

      <div className="goals-summary">
        <div className="summary-item">
          <span className="summary-value">{completedGoals}</span>
          <span className="summary-label">Completed</span>
        </div>
        <div className="summary-item">
          <span className="summary-value">{totalGoals - completedGoals}</span>
          <span className="summary-label">In Progress</span>
        </div>
        <div className="summary-item">
          <span className="summary-value">{Math.round((completedGoals / (totalGoals || 1)) * 100)}%</span>
          <span className="summary-label">Success Rate</span>
        </div>
      </div>

      <form onSubmit={addGoal} className="goal-form">
        <input
          type="text"
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
          placeholder="Set a new goal..."
          className="goal-input"
        />
        <select 
          value={goalCategory} 
          onChange={(e) => setGoalCategory(e.target.value)}
          className="category-select"
        >
          {Object.entries(categories).map(([key, { label }]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
        <button type="submit" className="add-goal-btn">+</button>
      </form>

      <div className="goals-list">
        {goals.length === 0 ? (
          <p className="no-goals">No goals yet. Set your first goal above!</p>
        ) : (
          goals.map(goal => (
            <div key={goal.id} className={`goal-item ${goal.completed ? 'completed' : ''}`}>
              <div className="goal-header">
                <button
                  className={`goal-check ${goal.completed ? 'completed' : ''}`}
                  onClick={() => toggleGoal(goal.id)}
                  style={{ '--goal-color': categories[goal.category].color }}
                >
                  {goal.completed ? '✓' : '○'}
                </button>
                <div className="goal-info">
                  <span className="goal-text">{goal.text}</span>
                  <span 
                    className="goal-category"
                    style={{ backgroundColor: categories[goal.category].color + '20', color: categories[goal.category].color }}
                  >
                    {categories[goal.category].label}
                  </span>
                </div>
                <button
                  className="delete-goal-btn"
                  onClick={() => deleteGoal(goal.id)}
                >
                  ✕
                </button>
              </div>

              {!goal.completed && (
                <div className="goal-progress-section">
                  <div className="progress-bar-container">
                    <div 
                      className="progress-bar-fill"
                      style={{ 
                        width: `${goal.progress}%`,
                        backgroundColor: getProgressColor(goal.progress)
                      }}
                    ></div>
                  </div>
                  <div className="progress-controls">
                    <button 
                      className="progress-btn"
                      onClick={() => updateGoalProgress(goal.id, goal.progress - 10)}
                    >
                      -10%
                    </button>
                    <span className="progress-text">{goal.progress}%</span>
                    <button 
                      className="progress-btn"
                      onClick={() => updateGoalProgress(goal.id, goal.progress + 10)}
                    >
                      +10%
                    </button>
                  </div>
                </div>
              )}

              {goal.completed && (
                <div className="goal-completed-message">
                  🎉 Goal achieved! Congratulations!
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GoalSetting;
