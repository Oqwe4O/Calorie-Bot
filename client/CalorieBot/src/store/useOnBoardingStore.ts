import { create } from 'zustand';

interface OnBoardingState {
    gender: null | 'male' | 'female';
    age: number;
    weight: number;
    height: number;
    setField: <K extends keyof OnBoardingState>(field: K, value: OnBoardingState[K]) => void;
}

export const useOnBoardingStore = create<OnBoardingState>((set) => ({
    gender: null,
    age: 20,
    weight: 78,
    height: 180,
    setField: (field, value) => set((state) => ({ ...state, [field]: value })),
}));