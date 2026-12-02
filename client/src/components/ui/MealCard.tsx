import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import arrowIcon from '../../assets/arrow.png';
import styles from '../../styles/ui/MealCard.module.scss';
import type { Meal } from "../../types/MealType.ts";

interface MealCardProps {
    icon: string;
    title: string;
    calories: string | number;
    meals: Meal[];
    onDelete?: (meal: Meal) => void;
}

export function MealCard({ icon, title, calories, meals, onDelete }: MealCardProps) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleOpen = () => {
        if (meals.length > 0) {
            setIsOpen((prev) => !prev);
        }
    };

    return (
        <div className={styles.mealCardContainer}>
            <button
                type="button"
                className={`${styles.mealCard} ${isOpen ? styles.active : ''}`}
                onClick={toggleOpen}
                disabled={meals.length === 0}
            >
                <div className={styles.mealInfo}>
                    <span className={styles.mealIcon}>{icon}</span>
                    <span className={styles.mealTitle}>{title}</span>
                </div>
                <div className={styles.mealStats}>
                    <span>{typeof calories === 'number' ? `${calories} ккал` : calories}</span>
                    {meals.length > 0 && (
                        <img
                            src={arrowIcon}
                            alt="arrow"
                            className={`theme-icon ${styles.arrowIcon} ${isOpen ? styles.open : ''}`}
                        />
                    )}
                </div>
            </button>

            <AnimatePresence>
                {isOpen && meals.length > 0 && (
                    <motion.div
                        className={styles.expandedList}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <div className={styles.listContent}>
                            {meals.map((meal) => (
                                <div key={meal.id} className={styles.mealItem}>
                                    <div className={styles.mealItemInfo}>
                                        <p className={styles.mealItemName}>{meal.name}</p>
                                        <p className={styles.mealItemMacros}>
                                            Б {Math.round(Number(meal.protein ?? 0))} · В {Math.round(Number(meal.carbs ?? 0))} · Ж {Math.round(Number(meal.fats ?? 0))}
                                        </p>
                                    </div>
                                    <p className={styles.mealItemCalories}>{meal.calories} ккал</p>
                                    {onDelete && (
                                        <button
                                            type="button"
                                            className={styles.deleteBtn}
                                            aria-label="Видалити"
                                            onClick={() => onDelete(meal)}
                                        >
                                            ✕
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}