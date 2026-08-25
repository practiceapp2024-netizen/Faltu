# Productivity Dashboard

A comprehensive web-based productivity dashboard built with React and Chart.js that helps you track daily tasks, manage Pomodoro timer sessions, build habits, set goals, and visualize your weekly productivity.

## Features

### 📋 Daily Tasks
- Add, complete, and delete tasks
- Filter tasks by status (All, Active, Completed)
- Visual progress bar showing completion rate
- Persistent storage using localStorage

### 🍅 Pomodoro Timer
- 25-minute focus sessions
- 5-minute short breaks
- 15-minute long breaks (after every 4 sessions)
- Automatic session tracking
- Motivational messages based on completed sessions
- Circular progress indicator

### 🎯 Habit Tracker
- Build and track daily habits
- Streak counter for motivation
- Weekly progress visualization (7-day view)
- Easy toggle for daily completion

### ⭐ Goal Setting
- Set personal, professional, health, and learning goals
- Track progress with percentage-based milestones
- Category-based organization
- Goal completion celebration

### 📊 Productivity Reports
- Bar chart showing daily activity breakdown
- Line chart for trend analysis
- Pie chart for activity distribution
- View last 7 days or 30 days
- Summary statistics
- Motivational insights based on performance

### 💡 Motivational Quotes
- Rotating collection of 25+ productivity quotes
- Auto-refresh every 2 minutes
- Manual refresh option
- Beautiful gradient background with animations

## Tech Stack

- **React** - Frontend framework
- **Chart.js** - Data visualization library
- **react-chartjs-2** - React wrapper for Chart.js
- **date-fns** - Date manipulation utilities
- **Vite** - Build tool and dev server
- **localStorage** - Client-side data persistence

## Getting Started

### Prerequisites
- Node.js (v16 or higher recommended)
- npm or yarn

### Installation

```bash
# Navigate to the project directory
cd productivity-dashboard

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Project Structure

```
productivity-dashboard/
├── src/
│   ├── components/
│   │   ├── TaskManager.jsx        # Daily task management
│   │   ├── TaskManager.css
│   │   ├── PomodoroTimer.jsx      # Pomodoro timer component
│   │   ├── PomodoroTimer.css
│   │   ├── HabitTracker.jsx       # Habit tracking
│   │   ├── HabitTracker.css
│   │   ├── GoalSetting.jsx        # Goal setting & tracking
│   │   ├── GoalSetting.css
│   │   ├── ProductivityReport.jsx # Charts & analytics
│   │   ├── ProductivityReport.css
│   │   ├── MotivationalQuotes.jsx # Quote display
│   │   └── MotivationalQuotes.css
│   ├── App.jsx                    # Main app component
│   ├── App.css                    # Global styles
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Base styles
├── index.html
├── package.json
└── vite.config.js
```

## Usage

### Navigation
The dashboard features a tabbed navigation system:
- **Dashboard** - Overview of all components
- **Tasks** - Full-screen task manager
- **Timer** - Focused Pomodoro timer view
- **Habits** - Dedicated habit tracking
- **Goals** - Goal management interface
- **Reports** - Productivity analytics

### Data Persistence
All your data is automatically saved to localStorage:
- Tasks
- Habits
- Goals
- Productivity tracking data

Data persists across browser sessions and is stored locally on your device.

### Productivity Tracking
The app automatically tracks:
- Completed Pomodoro sessions
- Finished tasks
- Habit completions
- Goal milestone achievements

This data powers the weekly/monthly reports with visualizations.

## Customization

### Themes
The app uses a purple gradient theme by default. You can customize colors in:
- `src/App.css` - Main app gradient
- Individual component CSS files for specific styling

### Adding More Quotes
Edit the `quotes` array in `src/components/MotivationalQuotes.jsx` to add your favorite motivational quotes.

### Timer Durations
Modify the `modes` object in `src/components/PomodoroTimer.jsx` to change timer durations:
```javascript
const modes = {
  pomodoro: { time: 25 * 60, label: 'Focus Time', color: '#667eea' },
  shortBreak: { time: 5 * 60, label: 'Short Break', color: '#2ecc71' },
  longBreak: { time: 15 * 60, label: 'Long Break', color: '#3498db' }
};
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

---

Built with ❤️ using React and Chart.js
