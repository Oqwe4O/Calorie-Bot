import { api } from './api.ts';
import type { Analysis } from '../types/AnalysisType.ts';
import { compressImage } from '../utils/compressImage.ts';

export const analyzeText = async (text: string): Promise<Analysis> => {
    const { data } = await api.post('/analyze/text', { text });
    return data;
};

export const analyzePhoto = async (photo: File): Promise<Analysis> => {
    const formData = new FormData();
    formData.append('photo', await compressImage(photo));

    const { data } = await api.post('/analyze/photo', formData);
    return data;
};