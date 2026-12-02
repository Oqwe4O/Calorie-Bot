import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Bar } from '../components/ui/Bar';
import { MealCard } from '../components/ui/MealCard';
import { ProgressRing } from '../components/ui/ProgressRing';
import { DashboardSkeleton } from '../components/sections/DashboardSkeleton';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getDailyLog, getMonth } from "../api/dailyLogService.ts";
import { deleteMeal } from "../api/mealService.ts";
import { useUser } from '../hooks/useUser.ts';
import {calculatePercent} from "../utils/percentCalculation.ts";
import { getLocalDate } from "../utils/dateUtils.ts";
import { confirmAction } from "../utils/telegram.ts";

import logo from '../assets/Logo3.png';
import mascot from '../assets/Logo4.png';

import styles from '../styles/pages/DashboardPage.module.scss';
import type {Meal} from "../types/MealType.ts";
import type {DailyLog, MonthDay} from "../types/DailyLogType.ts";
import {TimeToggle} from "../components/ui/TimeToggle.tsx";
import {AIModalMenu} from "../components/sections/AIModalMenu.tsx";
import {Toolbar} from "../components/layout/Toolbar.tsx";
import {Calendar} from "../components/sections/Calendar.tsx";

const mealSections = [
  { type: 'breakfast', icon: '☀️', title: 'Сніданок' },
  { type: 'lunch', icon: '🥗', title: 'Обід' },
  { type: 'dinner', icon: '🌙', title: 'Вечеря' },
  { type: 'snack', icon: '🍎', title: 'Перекус' },
];

function DashboardPage() {
  const location = useLocation();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState<'today' | 'month'>('today');
  const [isModalActive, setIsModalActive] = useState<boolean>(!!location.state?.openScan);
  const [selectedDate, setSelectedDate] = useState(getLocalDate());
  const [month, setMonth] = useState(new Date());

  const monthKey = getLocalDate(month).slice(0, 7);

  const { data: user } = useUser();

  const { data: dailyLog, isPending: isLogPending, isError: isLogError, refetch } = useQuery<DailyLog>({
    queryKey: ['daily_log', selectedDate],
    queryFn: () => getDailyLog(selectedDate),
    enabled: !!user,
  });

  const { data: monthDays = [] } = useQuery<MonthDay[]>({
    queryKey: ['month', monthKey],
    queryFn: () => getMonth(monthKey),
    enabled: !!user && activeTab === 'month',
  });

  const deleteMutation = useMutation({
    mutationFn: deleteMeal,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['daily_log'] });
      queryClient.invalidateQueries({ queryKey: ['month'] });
    }
  });

  const handleDelete = async (meal: Meal) => {
    if (await confirmAction(`Видалити «${meal.name}» зі щоденника?`)) {
      deleteMutation.mutate(meal.id);
    }
  };

  const changeTab = (tab: 'today' | 'month') => {
    setActiveTab(tab);
    if (tab === 'today') {
      setSelectedDate(getLocalDate());
      setMonth(new Date());
    }
  };

  if (!user || (isLogPending && !isLogError)) {
    return <DashboardSkeleton />;
  }

  const meals: Meal[] = dailyLog?.meals ?? [];
  const isEmpty = !isLogError && meals.length === 0;
  const isToday = selectedDate === getLocalDate();

  const currentCals = dailyLog?.total_calories || 0;
  const currentProtein = dailyLog?.total_protein || 0;
  const currentCarbs = dailyLog?.total_carbs || 0;
  const currentFats = dailyLog?.total_fats || 0;

  const maxCals = user.calorie_goal || 2000;
  const maxProtein = user.protein_goal || 100;
  const maxCarbs = user.carbs_goal || 200;
  const maxFats = user.fats_goal || 50;

  return (
      <div className={styles.dashboard}>
        <header className={styles.header}>
          <img src={logo} alt="Logo" className={styles.logo} />

          <TimeToggle activeTab={activeTab} setActiveTab={changeTab} />
        </header>

        {activeTab === 'month' && (
          <>
            <Calendar
                month={month}
                days={monthDays}
                calorieGoal={maxCals}
                selectedDate={selectedDate}
                onSelect={setSelectedDate}
                onMonthChange={setMonth}
            />
            <h2 className={styles.dayTitle}>
              {new Date(`${selectedDate}T00:00`).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' })}
            </h2>
          </>
        )}

        {isLogError && (
            <div className={styles.errorBanner}>
              <span>Не вдалося завантажити дані. Перевірте з'єднання.</span>
              <button type="button" onClick={() => refetch()}>Повторити</button>
            </div>
        )}

        {isEmpty ? (
            <div className={`${styles.mainCard} ${styles.emptyState}`}>
              <img src={mascot} alt="" className={styles.emptyMascot} />
              <h3>{isToday ? 'Ви ще нічого не їли сьогодні' : 'За цей день записів немає'}</h3>
              <p>Ваша норма — {maxCals} ккал. Сфотографуйте страву, і ШІ порахує КБЖУ за вас.</p>
              <button type="button" className={styles.emptyButton} onClick={() => setIsModalActive(true)}>
                + Додати страву
              </button>
            </div>
        ) : !isLogError && (
            <>
              <div className={styles.mainCard}>
                <ProgressRing currentCals={currentCals} maxCals={maxCals} />

                <div className={styles.macroList}>
                  <Bar label="Білки" value={`${currentProtein}/${maxProtein}`} percent={calculatePercent(currentProtein, maxProtein)} color="green" highlight />
                  <Bar label="Вуглеводи" value={`${currentCarbs}/${maxCarbs}`} percent={calculatePercent(currentCarbs, maxCarbs)} color="orange" />
                  <Bar label="Жири" value={`${currentFats}/${maxFats}`} percent={calculatePercent(currentFats, maxFats)} color="red" />
                </div>
              </div>

              <div className={styles.mealList}>
                {mealSections.map((section) => {
                  const sectionMeals = meals.filter((meal) => meal.meal_type === section.type);

                  return (
                      <MealCard
                          key={section.type}
                          icon={section.icon}
                          title={section.title}
                          calories={sectionMeals.reduce((sum, meal) => sum + meal.calories, 0)}
                          meals={sectionMeals}
                          onDelete={handleDelete}
                      />
                  );
                })}
              </div>
            </>
        )}

        <Toolbar
            activeTab="home"
            onScanClick={() => setIsModalActive(true)}
        />

        <AIModalMenu
            isOpen={isModalActive}
            date={selectedDate}
            onClose={() => setIsModalActive(false) }
        />
      </div>
  )
}

export default DashboardPage;