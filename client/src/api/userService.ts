import { api } from './api.ts';
import type { User } from '../types/UserType.ts';

export interface CreateUserData {
    gender: string | null;
    age: number;
    weight: number;
    height: number;
    activityLevel: string | null;
    goal: 'lose' | 'maintain' | 'gain' | null;
}

export const getMe = async (): Promise<User> => {
    const { data } = await api.get('/users/me');
    return data;
};

export const createUser = async (userData: CreateUserData): Promise<User> => {
    const { data } = await api.post('/users', userData);
    return data;
};

export const updateUser = async (userData: Record<string, string | number>): Promise<User> => {
    const { data } = await api.patch('/users/me', userData);
    return data;
};
