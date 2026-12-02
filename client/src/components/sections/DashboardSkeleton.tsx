import styles from '../../styles/sections/DashboardSkeleton.module.scss';

export function DashboardSkeleton() {
    return (
        <div className={styles.skeleton}>
            <div className={styles.header}>
                <div className={`${styles.block} ${styles.logo}`}></div>
                <div className={`${styles.block} ${styles.toggle}`}></div>
            </div>

            <div className={styles.card}>
                <div className={`${styles.block} ${styles.ring}`}></div>
                <div className={styles.bars}>
                    <div className={`${styles.block} ${styles.bar}`}></div>
                    <div className={`${styles.block} ${styles.bar}`}></div>
                    <div className={`${styles.block} ${styles.bar}`}></div>
                </div>
            </div>

            {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`${styles.block} ${styles.meal}`}></div>
            ))}
        </div>
    );
}
