import { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, BarElement, CategoryScale, LinearScale, PointElement, LineElement, Filler } from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import './ProductivityReport.css';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler
);

const ProductivityReport = ({ productivityData, tasks, habits }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Generate last 7 days data
  const getLastDaysData = (days) => {
    const dates = [];
    const data = {
      pomodoro: [],
      tasks: [],
      habits: []
    };

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      dates.push(date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));

      const dayData = productivityData.filter(item => 
        new Date(item.date).toISOString().split('T')[0] === dateStr
      );

      data.pomodoro.push(dayData.reduce((sum, item) => sum + (item.type === 'pomodoro' ? item.value : 0), 0));
      data.tasks.push(dayData.reduce((sum, item) => sum + (item.type === 'task' ? item.value : 0), 0));
      data.habits.push(dayData.reduce((sum, item) => sum + (item.type === 'habit' ? item.value : 0), 0));
    }

    return { dates, data };
  };

  const weekData = getLastDaysData(7);
  const monthData = getLastDaysData(30);

  const currentData = selectedPeriod === 'week' ? weekData : monthData;

  const barChartData = {
    labels: currentData.dates,
    datasets: [
      {
        label: 'Pomodoro Sessions',
        data: currentData.data.pomodoro,
        backgroundColor: 'rgba(102, 126, 234, 0.8)',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 1,
        borderRadius: 4
      },
      {
        label: 'Tasks Completed',
        data: currentData.data.tasks,
        backgroundColor: 'rgba(46, 204, 113, 0.8)',
        borderColor: 'rgba(46, 204, 113, 1)',
        borderWidth: 1,
        borderRadius: 4
      },
      {
        label: 'Habits Done',
        data: currentData.data.habits,
        backgroundColor: 'rgba(255, 107, 107, 0.8)',
        borderColor: 'rgba(255, 107, 107, 1)',
        borderWidth: 1,
        borderRadius: 4
      }
    ]
  };

  const lineChartData = {
    labels: currentData.dates,
    datasets: [
      {
        label: 'Total Activities',
        data: currentData.data.pomodoro.map((val, i) => val + currentData.data.tasks[i] + currentData.data.habits[i]),
        fill: true,
        backgroundColor: 'rgba(102, 126, 234, 0.2)',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: 'rgba(102, 126, 234, 1)'
      }
    ]
  };

  const totalPomodoro = currentData.data.pomodoro.reduce((a, b) => a + b, 0);
  const totalTasks = currentData.data.tasks.reduce((a, b) => a + b, 0);
  const totalHabits = currentData.data.habits.reduce((a, b) => a + b, 0);
  const totalActivities = totalPomodoro + totalTasks + totalHabits;

  const pieChartData = {
    labels: ['Pomodoro', 'Tasks', 'Habits'],
    datasets: [
      {
        data: [totalPomodoro, totalTasks, totalHabits],
        backgroundColor: [
          'rgba(102, 126, 234, 0.8)',
          'rgba(46, 204, 113, 0.8)',
          'rgba(255, 107, 107, 0.8)'
        ],
        borderColor: [
          'rgba(102, 126, 234, 1)',
          'rgba(46, 204, 113, 1)',
          'rgba(255, 107, 107, 1)'
        ],
        borderWidth: 2
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      }
    }
  };

  const getMotivationalMessage = () => {
    const avgPerDay = (totalActivities / currentData.dates.length).toFixed(1);
    if (avgPerDay >= 10) return "🏆 Incredible! You're a productivity machine!";
    if (avgPerDay >= 5) return "🔥 Great job! Keep the momentum going!";
    if (avgPerDay >= 3) return "💪 Good progress! You can do even better!";
    return "🌱 Every small step counts! Keep going!";
  };

  return (
    <div className="productivity-report">
      <h2>📊 Weekly Productivity Report</h2>

      <div className="period-selector">
        <button 
          className={`period-btn ${selectedPeriod === 'week' ? 'active' : ''}`}
          onClick={() => setSelectedPeriod('week')}
        >
          Last 7 Days
        </button>
        <button 
          className={`period-btn ${selectedPeriod === 'month' ? 'active' : ''}`}
          onClick={() => setSelectedPeriod('month')}
        >
          Last 30 Days
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card pomodoro">
          <div className="stat-icon">🍅</div>
          <div className="stat-value">{totalPomodoro}</div>
          <div className="stat-label">Pomodoro Sessions</div>
        </div>
        <div className="stat-card tasks">
          <div className="stat-icon">✓</div>
          <div className="stat-value">{totalTasks}</div>
          <div className="stat-label">Tasks Completed</div>
        </div>
        <div className="stat-card habits">
          <div className="stat-icon">🎯</div>
          <div className="stat-value">{totalHabits}</div>
          <div className="stat-label">Habits Tracked</div>
        </div>
        <div className="stat-card total">
          <div className="stat-icon">⭐</div>
          <div className="stat-value">{totalActivities}</div>
          <div className="stat-label">Total Activities</div>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-wrapper">
          <h3>Activity Overview</h3>
          <div className="chart">
            <Bar data={barChartData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-wrapper">
          <h3>Trend Analysis</h3>
          <div className="chart">
            <Line data={lineChartData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-wrapper">
          <h3>Distribution</h3>
          <div className="chart">
            <Pie data={pieChartData} options={pieOptions} />
          </div>
        </div>
      </div>

      <div className="motivation-section">
        <p className="motivation-message">{getMotivationalMessage()}</p>
        <p className="average-stat">
          Average: <strong>{(totalActivities / currentData.dates.length).toFixed(1)}</strong> activities per day
        </p>
      </div>
    </div>
  );
};

export default ProductivityReport;
