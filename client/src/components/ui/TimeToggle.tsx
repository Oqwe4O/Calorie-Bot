import iconGrid from '../../assets/icon-grid.svg';
import iconChart from '../../assets/icon-chart.svg';
import styles from '../../styles/ui/TimeToggle.module.scss';

interface TimeToggleProps {
    activeTab: 'today' | 'month';
    setActiveTab: (tab: 'today' | 'month') => void;
}

export function TimeToggle({ activeTab, setActiveTab }: TimeToggleProps) {
    return (
        <div className={styles.timeToggle}>
            <button
                type="button"
                className={`${styles.toggleBtn} ${activeTab === 'today' ? styles.active : ''}`}
                onClick={() => setActiveTab('today')}
            >
                <img src={iconGrid} alt="Grid" className={styles.toggleIcon} />
                <span>Сьогодні</span>
            </button>

            <button
                type="button"
                className={`${styles.toggleBtn} ${activeTab === 'month' ? styles.active : ''}`}
                onClick={() => setActiveTab('month')}
            >
                <img src={iconChart} alt="Chart" className={styles.toggleIcon} />
                <span>Місяць</span>
            </button>
        </div>
    );
}