import type { Meal } from './MealType.ts';

export interface DailyLog {
    id: string | null;
    date: string;
    total_calories: number;
    total_protein: number;
    total_fats: number;
    total_carbs: number;
    meals: Meal[];
}

export interface MonthDay {
    date: string;
    total_calories: number;
}