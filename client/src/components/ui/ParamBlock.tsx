import styles from '../../styles/ui/ParamBlock.module.scss';

interface ParamBlockProps {
    icon: string;
    label: string;
    value: string | number;
    unit?: string;
    onClick?: () => void;
}

export const ParamBlock = ({ icon, label, value, unit, onClick }: ParamBlockProps) => {
    return (
        <div className={styles.paramRow} onClick={onClick}>
            <div className={styles.leftGroup}>
                <div className={styles.iconWrapper}>
                    <span className={styles.icon}>{icon}</span>
                </div>
                <span className={styles.paramLabel}>{label}</span>
            </div>

            <div className={styles.rightGroup}>
                <span className={styles.paramValue}>
                    {value} {unit && <span className={styles.unit}>{unit}</span>}
                </span>

                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className={styles.chevron}>
                    <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
        </div>
    );
};