import '../styles/Dashboard.scss';

interface BarProps { label: string; 
  value: string; 
  percent: number 
}

export function Bar({ label, value, percent }: BarProps) {
  return (
    <div className="macro-item">
      <div className="macro-header">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="macro-track">
        <div className="macro-fill" style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
}