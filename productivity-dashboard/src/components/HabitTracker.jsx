import { useState, useEffect } from 'react';
import './HabitTracker.css';

const HabitTracker = ({ habits, setHabits, addProductivityData }) => {
  const [newHabit, setNewHabit] = useState('');
  const today = new Date().toDateString();

  const addHabit = (e) => {
    e.preventDefault();
    if (!newHabit.trim()) return;

    const habit = {
      id: Date.now(),
      name: newHabit,
      streak: 0,
      completedDates: [],
      createdAt: new Date().toISOString()
    };

    setHabits([...habits, habit]);
    setNewHabit('');
  };

  const toggleHabit = (id) => {
    const updatedHabits = habits.map(habit => {
      if (habit.id === id) {
        const isCompletedToday = habit.completedDates.includes(today);
        let newCompletedDates;
        let newStreak;

        if (isCompletedToday) {
          newCompletedDates = habit.completedDates.filter(date => date !== today);
          newStreak = Math.max(0, habit.streak - 1);
        } else {
          newCompletedDates = [...habit.completedDates, today];
          newStreak = habit.streak + 1;
          addProductivityData('habit', 1);
        }

        return {
          ...habit,
          completedDates: newCompletedDates,
          streak: newStreak
        };
      }
      return habit;
    });
    setHabits(updatedHabits);
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  const isCompletedToday = (habit) => {
    return habit.completedDates.includes(today);
  };

  const getWeeklyProgress = (habit) => {
    const dates = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      dates.push(date.toDateString());
    }
    
    return dates.map(date => ({
      date,
      completed: habit.completedDates.includes(date)
    }));
  };

  return (
    <div className="habit-tracker">
      <h2>🎯 Habit Tracker</h2>

      <form onSubmit={addHabit} className="habit-form">
        <input
          type="text"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          placeholder="Build a new habit..."
          className="habit-input"
        />
        <button type="submit" className="add-habit-btn">+</button>
      </form>

      <div className="habits-list">
        {habits.length === 0 ? (
          <p className="no-habits">No habits yet. Start building one!</p>
        ) : (
          habits.map(habit => (
            <div key={habit.id} className="habit-item">
              <div className="habit-header">
                <button
                  className={`habit-check ${isCompletedToday(habit) ? 'completed' : ''}`}
                  onClick={() => toggleHabit(habit.id)}
                >
                  {isCompletedToday(habit) ? '✓' : '○'}
                </button>
                <span className="habit-name">{habit.name}</span>
                <div className="habit-streak">
                  🔥 {habit.streak} day{habit.streak !== 1 ? 's' : ''}
                </div>
                <button
                  className="delete-habit-btn"
                  onClick={() => deleteHabit(habit.id)}
                >
                  ✕
                </button>
              </div>

              <div className="weekly-progress">
                {getWeeklyProgress(habit).map((day, index) => (
                  <div key={index} className="day-indicator">
                    <div className={`day-dot ${day.completed ? 'completed' : ''}`}></div>
                    <span className="day-label">
                      {new Date(day.date).toLocaleDateString('en-US', { weekday: 'narrow' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HabitTracker;
