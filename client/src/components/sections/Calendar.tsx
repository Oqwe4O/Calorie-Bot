import styles from '../../styles/sections/Calendar.module.scss';
import { getLocalDate } from '../../utils/dateUtils.ts';
import type { MonthDay } from '../../types/DailyLogType.ts';

interface CalendarProps {
    month: Date;
    days: MonthDay[];
    calorieGoal: number;
    selectedDate: string;
    onSelect: (date: string) => void;
    onMonthChange: (month: Date) => void;
}

const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];

export function Calendar({ month, days, calorieGoal, selectedDate, onSelect, onMonthChange }: CalendarProps) {
    const year = month.getFullYear();
    const monthIndex = month.getMonth();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const offset = (new Date(year, monthIndex, 1).getDay() + 6) % 7;

    const today = getLocalDate();
    const isCurrentMonth = getLocalDate(month).slice(0, 7) === today.slice(0, 7);
    const caloriesByDate = new Map(days.map((day) => [day.date, day.total_calories]));

    const getDayClass = (calories: number | undefined) => {
        if (!calories) return '';
        return calories > calorieGoal ? styles.over : styles.filled;
    };

    const title = month.toLocaleDateString('uk-UA', { month: 'long', year: 'numeric' });

    return (
        <div className={styles.calendar}>
            <div className={styles.header}>
                <button type="button" aria-label="Попередній місяць" onClick={() => onMonthChange(new Date(year, monthIndex - 1, 1))}>‹</button>
                <span>{title}</span>
                <button type="button" aria-label="Наступний місяць" disabled={isCurrentMonth} onClick={() => onMonthChange(new Date(year, monthIndex + 1, 1))}>›</button>
            </div>

            <div className={styles.grid}>
                {weekDays.map((day) => <span key={day} className={styles.weekDay}>{day}</span>)}

                {Array.from({ length: offset }).map((_, index) => <span key={`empty-${index}`}></span>)}

                {Array.from({ length: daysInMonth }).map((_, index) => {
                    const date = getLocalDate(new Date(year, monthIndex, index + 1));

                    return (
                        <button
                            type="button"
                            key={date}
                            disabled={date > today}
                            className={`${styles.day} ${getDayClass(caloriesByDate.get(date))} ${date === selectedDate ? styles.selected : ''} ${date === today ? styles.today : ''}`}
                            onClick={() => onSelect(date)}
                        >
                            {index + 1}
                        </button>
                    );
                })}
            </div>

            <div className={styles.legend}>
                <span><i className={styles.filled}></i>У межах норми</span>
                <span><i className={styles.over}></i>Перевищено</span>
            </div>
        </div>
    );
}