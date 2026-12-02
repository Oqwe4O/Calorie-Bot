import { Injectable } from '@nestjs/common';

@Injectable()
export class CalculatorService {
    calculateDailyCalories(weight: number, height: number, age: number, gender: string, activityLevel: string, goal: 'lose' | 'maintain' | 'gain' | string) {
        const genderModifier = gender === 'male' ? 5 : -161;
        const activityModifiers = {
            sedentary: 1.2,
            light: 1.375,
            moderate: 1.55,
            high: 1.725,
        };

        const bmr = (10 * weight) + (6.25 * height) - (5 * age) + genderModifier;
        const multiplier = activityModifiers[activityLevel] || 1.2;

        let tdee = bmr * multiplier;

        if (goal === 'lose') {
            tdee -= 500;
        } else if (goal === 'gain') {
            tdee += 500;
        }

        return Math.round(tdee);
    }
    calculateDailyPCF(calories: number, goal: 'lose' | 'maintain' | 'gain' | string) {
        let proteinPercent: number;
        let fatPercent: number;
        let carbPercent: number;

        switch (goal) {
            case 'lose':
                proteinPercent = 0.35;
                fatPercent = 0.30;
                carbPercent = 0.35;
                break;
            case 'maintain':
                proteinPercent = 0.30;
                fatPercent = 0.30;
                carbPercent = 0.40;
                break;
            case 'gain':
                proteinPercent = 0.30;
                fatPercent = 0.25;
                carbPercent = 0.45;
                break;
            default:
                return {
                    proteinGoal: 0,
                    fatsGoal: 0,
                    carbsGoal: 0
                };
        }

        const protein = Math.round((calories * proteinPercent) / 4);
        const fats = Math.round((calories * fatPercent) / 9);
        const carbs = Math.round((calories * carbPercent) / 4);

        return {
            proteinGoal: protein,
            fatsGoal: fats,
            carbsGoal: carbs
        };
    }
}
