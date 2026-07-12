import arrowIcon from '../assets/arrow.png';
import '../styles/Dashboard.scss';

interface MealCardProps { 
    icon: string; 
    title: string; 
    calories: string 
} 

export function MealCard({ icon, title, calories }: MealCardProps) {
    return (
        <button className="meal-card">
        <div className="meal-info">
            <span className="meal-icon">{icon}</span>
            <span className="meal-title">{title}</span>
        </div>
        <div className="meal-stats">
            <span>{calories}</span>
            <img src={arrowIcon} alt="arrow" className="arrow-icon" />
        </div>
        </button>
  );
}; 