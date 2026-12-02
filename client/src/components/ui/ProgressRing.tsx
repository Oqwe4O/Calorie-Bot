import styles from '../../styles/ui/ProgressRing.module.scss';

interface ProgressRingProps {
    currentCals: number;
    maxCals: number;
}

export const ProgressRing = ({ currentCals, maxCals }: ProgressRingProps) => {
    const radius = 130.5;
    const strokeWidth = 16;
    const center = 145;
    const svgSize = 290;

    const circumference = 2 * Math.PI * radius;
    const percent = Math.min(currentCals / (maxCals || 1), 1);
    const strokeDashoffset = circumference - percent * circumference;
    const isOver = currentCals > maxCals;

    return (
        <div className={`${styles.container} ${isOver ? styles.overLimit : ''}`}>
            <svg width={svgSize} height={svgSize} className={styles.svg}>
                <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    strokeWidth={strokeWidth}
                    className={styles.circleBg}
                />
                <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    strokeWidth={strokeWidth}
                    className={styles.circleProgress}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                />
            </svg>
            <div className={styles.text}>
                <span className={styles.current}>{currentCals}</span>
                <span className={styles.maximum}>з {maxCals} ккал</span>
                {isOver && <span className={styles.overText}>+{currentCals - maxCals} понад норму</span>}
            </div>
        </div>
    );
};