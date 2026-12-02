import { useState } from 'react';
import styles from '../../styles/sections/AnalysisResult.module.scss';

interface EditableNumberProps {
    label: string;
    value: number;
    unit: string;
    color: string;
    onChange: (value: number) => void;
}

export function EditableNumber({ label, value, unit, color, onChange }: EditableNumberProps) {
    const [isEditing, setIsEditing] = useState(false);

    const commit = (raw: string) => {
        const parsed = Math.round(Number(raw));
        if (!Number.isNaN(parsed) && parsed >= 0) {
            onChange(parsed);
        }
        setIsEditing(false);
    };

    return (
        <div className={styles.editableNumber}>
            <span className={styles.editableLabel}>{label}</span>

            {isEditing ? (
                <input
                    type="number"
                    inputMode="numeric"
                    autoFocus
                    defaultValue={value}
                    className={styles.editableInput}
                    onBlur={(e) => commit(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && commit(e.currentTarget.value)}
                />
            ) : (
                <button type="button" className={styles.editableValue} style={{ color }} onClick={() => setIsEditing(true)}>
                    {value}<span>{unit}</span>
                </button>
            )}
        </div>
    );
}