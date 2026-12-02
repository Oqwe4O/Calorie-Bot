import styles from '../../styles/sections/AnalysisStatus.module.scss';

export type AnalysisStatusType = 'loading' | 'not-recognized' | 'offline' | 'error';

interface AnalysisStatusProps {
    status: AnalysisStatusType;
    photoUrl: string | null;
    errorMessage?: string;
    onRetry: () => void;
    onManualInput: () => void;
}

export function AnalysisStatus({ status, photoUrl, errorMessage, onRetry, onManualInput }: AnalysisStatusProps) {
    if (status === 'loading') {
        return (
            <div className={styles.loading}>
                {photoUrl ? (
                    <div className={styles.scanFrame}>
                        <img src={photoUrl} alt="Фото страви" />
                        <span className={styles.scanLine}></span>
                    </div>
                ) : (
                    <div className={styles.skeletonList}>
                        <div className={`${styles.skeleton} ${styles.skeletonWide}`}></div>
                        <div className={styles.skeleton}></div>
                        <div className={styles.skeletonRow}>
                            <div className={styles.skeleton}></div>
                            <div className={styles.skeleton}></div>
                            <div className={styles.skeleton}></div>
                            <div className={styles.skeleton}></div>
                        </div>
                    </div>
                )}
                <h3>Аналіз ШІ...</h3>
                <p>Розпізнаємо страву та підраховуємо КБЖУ</p>
            </div>
        );
    }

    if (status === 'not-recognized') {
        return (
            <div className={styles.error}>
                <div className={styles.visual} style={photoUrl ? { backgroundImage: `url(${photoUrl})` } : undefined}>
                    <span className={styles.emoji}>🔍</span>
                    <span className={styles.badge}>Страву не розпізнано</span>
                </div>
                <h3>ШІ не зміг розпізнати страву</h3>
                <p>Можливо, фото нечітке, занадто темне або на ньому кілька страв одночасно. Спробуйте ще раз або введіть назву вручну.</p>
                <div className={styles.tips}>
                    <b>Поради для кращого результату</b>
                    <span>📸 Сфотографуйте страву зверху, при хорошому освітленні</span>
                    <span>🍽️ Одна страва на фото — точніше розпізнавання</span>
                    <span>✍️ Або опишіть страву текстом нижче</span>
                </div>
                <button type="button" className={styles.primaryBtn} onClick={onRetry}>Спробувати ще раз</button>
                <button type="button" className={styles.secondaryBtn} onClick={onManualInput}>Ввести назву вручну</button>
            </div>
        );
    }

    if (status === 'offline') {
        return (
            <div className={styles.error}>
                <div className={styles.visual}>
                    <span className={styles.emoji}>📡</span>
                    <span className={`${styles.badge} ${styles.badgeLight}`}>Немає з'єднання</span>
                </div>
                <h3>Зник інтернет</h3>
                <p>ШІ-аналіз потребує підключення до мережі. Перевірте Wi-Fi або мобільний інтернет і спробуйте знову.</p>
                <button type="button" className={styles.primaryBtn} onClick={onRetry}>Повторити спробу</button>
            </div>
        );
    }

    return (
        <div className={styles.error}>
            <h3>Щось пішло не так</h3>
            <p>{errorMessage || 'Сервіс тимчасово недоступний. Спробуйте трохи пізніше.'}</p>
            <button type="button" className={styles.primaryBtn} onClick={onRetry}>Спробувати ще раз</button>
        </div>
    );
}