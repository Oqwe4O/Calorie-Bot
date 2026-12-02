import { api } from './api.ts';
import type { DailyLog, MonthDay } from '../types/DailyLogType.ts';

export const getDailyLog = async (date: string): Promise<DailyLog> => {
    const { data } = await api.get('/daily-logs', { params: { date } });
    return data;
};

export const getMonth = async (month: string): Promise<MonthDay[]> => {
    const { data } = await api.get('/daily-logs/month', { params: { month } });
    return data;
};
