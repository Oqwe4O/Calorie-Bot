export interface User {
    id: string;
    telegram_id: string;
    gender: 'male' | 'female';
    age: number;
    weight: number | string;
    height: number | string;
    activity_level: 'sedentary' | 'light' | 'moderate' | 'high';
    goal: 'lose' | 'maintain' | 'gain';
    calorie_goal: number;
    protein_goal: number;
    fats_goal: number;
    carbs_goal: number;
}