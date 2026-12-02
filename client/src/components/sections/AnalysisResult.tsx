import { useState } from 'react';
import styles from '../../styles/sections/AnalysisResult.module.scss';
import { EditableNumber } from '../ui/EditableNumber.tsx';
import { getDefaultMealType } from '../../utils/dateUtils.ts';
import type { Analysis } from '../../types/AnalysisType.ts';
import type { MealTypeKey } from '../../types/MealType.ts';

interface AnalysisResultProps {
    analysis: Analysis;
    photoUrl: string | null;
    isSaving: boolean;
    onSave: (result: Analysis, mealType: MealTypeKey) => void;
}

const mealTypeOptions: { value: MealTypeKey; label: string }[] = [
    { value: 'breakfast', label: 'Сніданок ☀️' },
    { value: 'lunch', label: 'Обід 🥗' },
    { value: 'dinner', label: 'Вечеря 🌙' },
    { value: 'snack', label: 'Перекус 🍎' },
];

export function AnalysisResult({ analysis, photoUrl, isSaving, onSave }: AnalysisResultProps) {
    const [draft, setDraft] = useState<Analysis>(analysis);
    const [mealType, setMealType] = useState<MealTypeKey>(getDefaultMealType());

    const setField = <K extends keyof Analysis>(field: K, value: Analysis[K]) => {
        setDraft((prev) => ({ ...prev, [field]: value }));
    };

    const changePortion = (raw: string) => {
        const portion = Math.max(0, Math.round(Number(raw) || 0));

        setDraft((prev) => {
            if (!prev.portion || !portion) {
                return { ...prev, portion };
            }

            const ratio = portion / prev.portion;
            return {
                ...prev,
                portion,
                calories: Math.round(prev.calories * ratio),
                protein: Math.round(prev.protein * ratio),
                fats: Math.round(prev.fats * ratio),
                carbs: Math.round(prev.carbs * ratio),
            };
        });
    };

    const removeIngredient = (index: number) => {
        setField('ingredients', draft.ingredients.filter((_, i) => i !== index));
    };

    return (
        <div className={styles.result}>
            {photoUrl && (
                <div className={styles.photo}>
                    <img src={photoUrl} alt={draft.name} />
                    <span className={styles.confidence}>
                        <span className={styles.dot}></span>{draft.confidence}% впевненість
                    </span>
                </div>
            )}

            <p className={styles.fieldLabel}>Назва страви</p>
            <label className={styles.field}>
                <input value={draft.name} onChange={(e) => setField('name', e.target.value)} />
                <span className={styles.fieldIcon}>✎</span>
            </label>

            <p className={styles.fieldLabel}>Порція</p>
            <label className={styles.field}>
                <input
                    type="number"
                    inputMode="numeric"
                    value={draft.portion || ''}
                    onChange={(e) => changePortion(e.target.value)}
                />
                <span className={styles.fieldUnit}>г</span>
                <span className={styles.fieldIcon}>✎</span>
            </label>

            <p className={styles.fieldLabel}>КБЖУ · натисніть для редагування</p>
            <div className={styles.macrosBox}>
                <EditableNumber label="Калорії" value={draft.calories} unit="ккал" color="var(--app-text-strong)" onChange={(v) => setField('calories', v)} />
                <EditableNumber label="Білки" value={draft.protein} unit="г" color="#4EAF77" onChange={(v) => setField('protein', v)} />
                <EditableNumber label="Вуглеводи" value={draft.carbs} unit="г" color="#E9A944" onChange={(v) => setField('carbs', v)} />
                <EditableNumber label="Жири" value={draft.fats} unit="г" color="#E66B6B" onChange={(v) => setField('fats', v)} />
            </div>

            {draft.ingredients.length > 0 && (
                <>
                    <p className={styles.fieldLabel}>Інгредієнти · натисніть, щоб прибрати</p>
                    <div className={styles.ingredients}>
                        {draft.ingredients.map((ingredient, index) => (
                            <button type="button" key={`${ingredient}-${index}`} className={styles.chip} onClick={() => removeIngredient(index)}>
                                {ingredient} ✕
                            </button>
                        ))}
                    </div>
                </>
            )}

            <p className={styles.fieldLabel}>Додати до</p>
            <label className={styles.field}>
                <select value={mealType} onChange={(e) => setMealType(e.target.value as MealTypeKey)}>
                    {mealTypeOptions.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                </select>
                <span className={styles.fieldIcon}>⌄</span>
            </label>

            <div className={styles.footer}>
                <button
                    type="button"
                    className={styles.saveBtn}
                    disabled={isSaving || !draft.name.trim()}
                    onClick={() => onSave({ ...draft, name: draft.name.trim() }, mealType)}
                >
                    {isSaving ? 'Зберігаємо...' : '✓ Зберегти у щоденник'}
                </button>
            </div>
        </div>
    );
}