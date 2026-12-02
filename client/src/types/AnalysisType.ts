export interface Analysis {
    name: string;
    portion: number;
    calories: number;
    protein: number;
    fats: number;
    carbs: number;
    ingredients: string[];
    confidence: number;
}