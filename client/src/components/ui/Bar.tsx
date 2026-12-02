import styles from '../../styles/ui/Bar.module.scss';

interface BarProps {
    label: string;
    value: string;
    percent: number;
    color?: 'green' | 'orange' | 'red';
    highlight?: boolean;
}

const colorClasses = {
    green: styles.colorGreen,
    orange: styles.colorOrange,
    red: styles.colorRed,
};

export function Bar({ label, value, percent, color = 'green', highlight = false }: BarProps) {
    const isOver = percent > 100;

    return (
        <div className={`${styles.macroItem} ${isOver ? styles.over : ''} ${highlight ? styles.highlight : ''}`}>
            <div className={styles.macroHeader}>
                <span>{label}</span>
                <span className={styles.macroValue}>{value}</span>
            </div>
            <div className={`${styles.macroTrack} ${colorClasses[color]}`}>
                <div className={styles.macroFill} style={{ width: `${Math.min(percent, 100)}%` }}></div>
            </div>
        </div>
    );
}