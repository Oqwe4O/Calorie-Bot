import { Bar } from '../components/Bar.tsx'
import { MealCard } from '../components/MealCard'
import '../styles/Dashboard.scss';
import logo from '../assets/Logo3.png';

function Dashboard() {
  const currentCals = 1200;
  const maxCals = 1600;
  
  const radius = 80; 
  const circumference = 2 * Math.PI * radius;
  const percent = currentCals / maxCals;
  const strokeDashoffset = circumference - percent * circumference;

  return (
    <div className="dashboard">
      
      <img src={logo} alt="Logo" className="logo" />

      <div className="main-card">
        <div className="chart-container">
          <svg width="180" height="180">
            <circle cx="90" cy="90" r={radius} stroke="#e5e7eb" strokeWidth="16" fill="transparent" />
            <circle
              cx="90"
              cy="90"
              r={radius}
              stroke="#4EAF77"
              strokeWidth="16"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1s ease-out' }}
            />
          </svg>
          <div className="chart-text">
            {currentCals}/{maxCals}
          </div>
        </div>

        <div className="macro-list">
          <Bar label="Білки" value="00/00" percent={20} />
          <Bar label="Вуглеводи" value="00/00" percent={15} />
          <Bar label="Жири" value="00/00" percent={10} />
        </div>
      </div>

      <div className="meal-list">
        <MealCard icon="☀️" title="Сніданок" calories="000 ккал " />
        <MealCard icon="🥗" title="Обід" calories="000 ккал " />
        <MealCard icon="🌙" title="Вечеря" calories="000 ккал " />
        <MealCard icon="🍎" title="Перекус" calories="000 ккал " />
      </div>

    </div>
  );
}

export default Dashboard
