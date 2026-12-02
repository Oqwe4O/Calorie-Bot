interface CalorieParams {
    weight: number;
    height: number;
    age: number;
    gender: 'male' | 'female' | null;
    activityLevel: 'sedentary' | 'light' | 'moderate' | 'high' | null;
    goal: 'lose' | 'maintain' | 'gain' | null;
}

export const calculateCalories = ({ weight, height, age, gender, activityLevel, goal }: CalorieParams): number => {
    if (!weight || !height || !age || !activityLevel || !goal) return 0;

    let bmr = (10 * weight) + (6.25 * height) - (5 * age);
    bmr += gender === 'male' ? 5 : -161;

    const multipliers = { sedentary: 1.2, light: 1.375, moderate: 1.55, high: 1.725 };
    let tdee = bmr * multipliers[activityLevel];

    if (goal === 'lose') tdee -= 500;
    if (goal === 'gain') tdee += 500;

    return Math.round(tdee);
};