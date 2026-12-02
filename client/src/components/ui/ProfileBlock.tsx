import styles from '../../styles/ui/ProfileBlock.module.scss'

interface ProfileBlockProps {
    avatar: string;
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
}

export const ProfileBlock = ({ avatar, calories, protein, carbs, fats }: ProfileBlockProps) => {
    return (
        <div className={styles.profileInfo}>
            <div className={styles.avatarWrapper}>
                <span className={styles.avatarEmoji}>{ avatar === 'male' ? "👨" : "👩"}️</span>
            </div>
            <div className={styles.statsWrapper}>
                <p className={styles.subtitle}>Ваша щоденна норма</p>
                <h2 className={styles.calories}>{calories}</h2>
                <p className={styles.macros}>{`Б ${protein}г · В ${carbs}г · Ж ${fats}г`}</p>
            </div>
        </div>
    );
};