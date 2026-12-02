import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../../styles/sections/EditProfileModal.module.scss';

interface EditProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
    field: string | null;
    currentValue: string | number;
    onSave: (field: string, newValue: string | number) => void;
}

export function EditProfileModal({ isOpen, onClose, field, currentValue, onSave }: EditProfileModalProps) {
    const [value, setValue] = useState<string | number>(currentValue);

    const handleSave = () => {
        if (field) {
            onSave(field, value);
            onClose();
        }
    };

    const getTitle = () => {
        switch (field) {
            case 'weight': return 'Введіть нову вагу (кг)';
            case 'height': return 'Введіть новий зріст (см)';
            case 'age': return 'Введіть ваш вік';
            case 'gender': return 'Оберіть стать';
            case 'activity_level': return 'Рівень активності';
            case 'goal': return 'Ваша ціль';
            default: return 'Редагування';
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className={styles.backdrop}
                        onClick={onClose}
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
                        <div className={styles.headerBlock}>
                            <p className={styles.title}>{getTitle()}</p>
                            <button type="button" onClick={onClose} className={styles.closeBtn}>✕</button>
                        </div>

                        <div className={styles.inputContainer}>
                            {['weight', 'height', 'age'].includes(field || '') ? (
                                <input
                                    type="number"
                                    className={styles.inputElement}
                                    value={value}
                                    onChange={(e) => setValue(Number(e.target.value))}
                                    autoFocus
                                />
                            ) : field === 'gender' ? (
                                <select className={styles.selectElement} value={value} onChange={(e) => setValue(e.target.value)}>
                                    <option value="male">Чоловік</option>
                                    <option value="female">Жінка</option>
                                </select>
                            ) : field === 'activity_level' ? (
                                <select className={styles.selectElement} value={value} onChange={(e) => setValue(e.target.value)}>
                                    <option value="sedentary">Сидячий</option>
                                    <option value="light">Легка активність</option>
                                    <option value="moderate">Помірна активність</option>
                                    <option value="high">Висока активність</option>
                                </select>
                            ) : field === 'goal' ? (
                                <select className={styles.selectElement} value={value} onChange={(e) => setValue(e.target.value)}>
                                    <option value="lose">Схуднення</option>
                                    <option value="maintain">Підтримка ваги</option>
                                    <option value="gain">Набір маси</option>
                                </select>
                            ) : null}
                        </div>

                        <button type="button" className={styles.saveBtn} onClick={handleSave}>
                            Зберегти
                        </button>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}