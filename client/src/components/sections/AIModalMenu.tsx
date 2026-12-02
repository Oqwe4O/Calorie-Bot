import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import styles from '../../styles/sections/AIModalMenu.module.scss';

import iconCamera from '../../assets/icon-camera.svg';
import iconGallery from '../../assets/icon-gallery.svg';
import iconText from '../../assets/icon-text.svg';

import { analyzePhoto, analyzeText } from '../../api/analyzeService.ts';
import { createMeal } from '../../api/mealService.ts';
import { getLocalDate } from '../../utils/dateUtils.ts';
import { AnalysisResult } from './AnalysisResult.tsx';
import { AnalysisStatus, type AnalysisStatusType } from './AnalysisStatus.tsx';
import type { Analysis } from '../../types/AnalysisType.ts';
import type { MealTypeKey } from '../../types/MealType.ts';

interface AIScanModalProps {
    isOpen: boolean;
    onClose: () => void;
    date?: string;
}

type Step = 'menu' | 'result' | AnalysisStatusType;

const getErrorStep = (error: unknown): AnalysisStatusType => {
    if (isAxiosError(error)) {
        if (!error.response) return 'offline';
        if (error.response.status === 422) return 'not-recognized';
    }
    return 'error';
};

const getErrorMessage = (error: unknown) => {
    if (isAxiosError(error)) {
        const message = error.response?.data?.message;
        return Array.isArray(message) ? message[0] : message;
    }
    return undefined;
};

export function AIModalMenu({ isOpen, onClose, date }: AIScanModalProps) {
    const [isTextActive, setIsTextActive] = useState(false);
    const [step, setStep] = useState<Step>('menu');
    const [text, setText] = useState('');
    const [photo, setPhoto] = useState<File | null>(null);
    const [photoUrl, setPhotoUrl] = useState<string | null>(null);
    const [analysis, setAnalysis] = useState<Analysis | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | undefined>();

    const cameraInput = useRef<HTMLInputElement>(null);
    const galleryInput = useRef<HTMLInputElement>(null);
    const queryClient = useQueryClient();

    useEffect(() => {
        return () => {
            if (photoUrl) URL.revokeObjectURL(photoUrl);
        };
    }, [photoUrl]);

    const analyzeMutation = useMutation({
        mutationFn: (input: File | string) => typeof input === 'string' ? analyzeText(input) : analyzePhoto(input),
        onMutate: () => setStep('loading'),
        onSuccess: (result) => {
            setAnalysis(result);
            setStep('result');
        },
        onError: (error) => {
            setErrorMessage(getErrorMessage(error));
            setStep(getErrorStep(error));
        }
    });

    const saveMutation = useMutation({
        mutationFn: createMeal,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['daily_log'] });
            queryClient.invalidateQueries({ queryKey: ['month'] });
            handleClose();
        },
        onError: (error) => {
            setErrorMessage(getErrorMessage(error));
            setStep(getErrorStep(error));
        }
    });

    const reset = () => {
        setIsTextActive(false);
        setStep('menu');
        setText('');
        setPhoto(null);
        setPhotoUrl(null);
        setAnalysis(null);
        setErrorMessage(undefined);
    };

    const handleClose = () => {
        reset();
        onClose();
    };

    const handlePhoto = (file: File | undefined) => {
        if (!file) return;

        setPhoto(file);
        setPhotoUrl(URL.createObjectURL(file));
        analyzeMutation.mutate(file);
    };

    const handleText = () => {
        if (!text.trim()) return;

        setPhoto(null);
        setPhotoUrl(null);
        analyzeMutation.mutate(text.trim());
    };

    const handleRetry = () => {
        if (analysis) {
            setStep('result');
        } else if (photo) {
            analyzeMutation.mutate(photo);
        } else if (text.trim()) {
            analyzeMutation.mutate(text.trim());
        } else {
            setStep('menu');
        }
    };

    const handleManualInput = () => {
        setStep('menu');
        setIsTextActive(true);
    };

    const handleSave = (result: Analysis, mealType: MealTypeKey) => {
        setAnalysis(result);
        saveMutation.mutate({
            date: date ?? getLocalDate(),
            meal_type: mealType,
            name: result.name,
            calories: result.calories,
            protein: result.protein,
            fats: result.fats,
            carbs: result.carbs,
        });
    };

    const titles: Partial<Record<Step, string>> = {
        menu: 'ШІ-сканер їжі',
        result: 'Результат аналізу',
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className={styles.backdrop}
                        onClick={handleClose}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    />

                    <motion.div
                        className={styles.bottomSheet}
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 250 }}
                    >
                        <input ref={cameraInput} type="file" accept="image/*" capture="environment" hidden
                               onChange={(e) => { handlePhoto(e.target.files?.[0]); e.target.value = ''; }} />
                        <input ref={galleryInput} type="file" accept="image/*" hidden
                               onChange={(e) => { handlePhoto(e.target.files?.[0]); e.target.value = ''; }} />

                        <div className={styles.headerBlock}>
                            <div className={styles.headerTitle}>
                                <p>{titles[step] ?? ''}</p>
                                <button type="button" onClick={handleClose} className={styles.closeBtn}>✕</button>
                            </div>
                            {step === 'menu' && (
                                <p className={styles.description}>
                                    Сфотографуйте страву або опишіть її — ШІ розпізнає та підрахує КБЖУ автоматично.
                                </p>
                            )}
                        </div>

                        {step === 'menu' && (
                            <>
                                <div className={styles.actionGrid}>
                                    <button type="button" className={styles.actionCard} onClick={() => cameraInput.current?.click()}>
                                        <div className={styles.iconWrapper}>
                                            <img src={iconCamera} alt="Камера" />
                                        </div>
                                        <p className={styles.cardTitle}>Камера</p>
                                        <h2 className={styles.cardSubtitle}>Зробити фото</h2>
                                    </button>
                                    <button type="button" className={styles.actionCard} onClick={() => galleryInput.current?.click()}>
                                        <div className={styles.iconWrapper}>
                                            <img src={iconGallery} alt="Галерея" />
                                        </div>
                                        <p className={styles.cardTitle}>Галерея</p>
                                        <h2 className={styles.cardSubtitle}>Обрати фото</h2>
                                    </button>
                                </div>

                                <div className={styles.divider}>
                                    <span>або введіть текст</span>
                                </div>

                                <div className={styles.textActionWrapper}>
                                    {isTextActive ? (
                                        <div className={styles.activeTextContainer}>
                                            <div className={styles.inputWrapper}>
                                                <div className={styles.inputIconWrapper}>
                                                    <img src={iconText} alt="Текст" />
                                                </div>
                                                <input
                                                    type="text"
                                                    className={styles.textInput}
                                                    placeholder='Наприклад: борщ, куряча грудка...'
                                                    maxLength={500}
                                                    value={text}
                                                    onChange={(e) => setText(e.target.value)}
                                                    onKeyDown={(e) => e.key === 'Enter' && handleText()}
                                                    autoFocus
                                                />
                                            </div>
                                            <button type="button" className={styles.analyzeBtn} disabled={!text.trim()} onClick={handleText}>
                                                Аналізувати →
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            type="button"
                                            className={styles.textBtn}
                                            onClick={() => setIsTextActive(true)}
                                        >
                                            <div className={styles.textIconWrapper}>
                                                <img src={iconText} alt="Текст" />
                                            </div>
                                            <div className={styles.textBtnInfo}>
                                                <p className={styles.textBtnTitle}>Описати страву текстом</p>
                                                <h2 className={styles.textBtnSubtitle}>Наприклад: "борщ" або "куряча грудка з рисом"</h2>
                                            </div>
                                        </button>
                                    )}
                                </div>
                            </>
                        )}

                        {step === 'result' && analysis && (
                            <AnalysisResult
                                analysis={analysis}
                                photoUrl={photoUrl}
                                isSaving={saveMutation.isPending}
                                onSave={handleSave}
                            />
                        )}

                        {step !== 'menu' && step !== 'result' && (
                            <AnalysisStatus
                                status={step}
                                photoUrl={photoUrl}
                                errorMessage={errorMessage}
                                onRetry={step === 'not-recognized' ? () => { reset(); cameraInput.current?.click(); } : handleRetry}
                                onManualInput={handleManualInput}
                            />
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}