import { api } from './api.ts';
import type { Meal, MealTypeKey } from '../types/MealType.ts';

export interface CreateMealData {
    date: string;
    meal_type: MealTypeKey;
    name: string;
    calories: number;
    protein: number;
    fats: number;
    carbs: number;
}

export const createMeal = async (mealData: CreateMealData): Promise<Meal> => {
    const { data } = await api.post('/meals', mealData);
    return data;
};

export const deleteMeal = async (id: string) => {
    const { data } = await api.delete(`/meals/${id}`);
    return data;
};
