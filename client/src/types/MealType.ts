export type MealTypeKey = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface Meal {
    id: string;
    daily_log_id: string;
    name: string;
    calories: number;
    protein?: number;
    fats?: number;
    carbs?: number;
    meal_type: string;
    created_at?: string;
}