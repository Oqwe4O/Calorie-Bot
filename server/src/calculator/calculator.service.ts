import { Injectable } from '@nestjs/common';

@Injectable()
export class CalculatorService {
    calculateDailyCalories(weight: number, height: number, age: number, gender: string, activityLevel: string) {
        const genderModifier = gender === 'male' ? 5 : -161;
        const activityModifiers = {
            sedentary: 1.2,
            light: 1.375,
            moderate: 1.55,
            active: 1.725,
        }

        const bmr = (10 * weight) + (6.25 * height) - (5 * age) + genderModifier;
        const multiplier = activityModifiers[activityLevel] || 1.2;
        return Math.round(bmr * multiplier);
    }
}
