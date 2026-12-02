import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTelegramBackButton } from '../hooks/useTelegramBackButton.ts';
import styles from "../styles/pages/ProfilePage.module.scss";
import { Toolbar } from '../components/layout/Toolbar';
import { ProfileBlock } from '../components/ui/ProfileBlock';
import { ParamBlock } from '../components/ui/ParamBlock';
import logo from '../assets/Logo3.png';
import { AIModalMenu } from "../components/sections/AIModalMenu.tsx";
import { EditProfileModal } from "../components/sections/EditProfileModal.tsx";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser } from "../api/userService.ts";
import { useUser, USER_QUERY_KEY } from "../hooks/useUser.ts";
import {Spinner} from "../components/ui/Spinner.tsx";
import type { User } from "../types/UserType.ts";

function ProfilePage() {
    const navigate = useNavigate();
    useTelegramBackButton(() => navigate('/dashboard'));

    const [isScanModalActive, setIsScanModalActive] = useState(false);

    const [editingField, setEditingField] = useState<string | null>(null);

    const queryClient = useQueryClient();

    const { data: user, isLoading } = useUser();

    const updateMutation = useMutation({
        mutationFn: updateUser,
        onSuccess: (updatedUser) => {
            queryClient.setQueryData(USER_QUERY_KEY, updatedUser);
        }
    });

    const handleSaveParam = (field: string, newValue: string | number) => {
        const key = field === 'activity_level' ? 'activityLevel' : field;
        updateMutation.mutate({ [key]: newValue });
    };

    if (isLoading || !user) {
        return <Spinner/>
    }

    const activityTable = {
        'sedentary': 'Сидячий',
        'light': 'Легка активність',
        'moderate': 'Помірна активність',
        'high': 'Висока активність'
    };

    const goalTable = {
        'lose': 'Схуднення',
        'maintain': 'Підтримка ваги',
        'gain': 'Набір маси'
    };

    const activityLevel = activityTable[user.activity_level as keyof typeof activityTable];
    const goal = goalTable[user.goal as keyof typeof goalTable];

    return (
        <div className={styles.profileContainer}>
            <header className={styles.profileHeader}>
                <img src={logo} alt="Logo" className={styles.logo} />
                <h1>Мій профіль</h1>
                <p>Натисніть на параметр, щоб змінити</p>
            </header>

            <main className={styles.profileMain}>
                <ProfileBlock
                    avatar={user.gender}
                    calories={user.calorie_goal}
                    protein={user.protein_goal}
                    carbs={user.carbs_goal}
                    fats={user.fats_goal}
                />

                <div className={styles.section}>
                    <p className={styles.sectionTitle}>ТІЛО</p>
                    <div className={styles.paramsCard}>
                        <ParamBlock icon="⚖️" label="Вага" value={user.weight} unit="кг" onClick={() => setEditingField('weight')} />
                        <ParamBlock icon="📏" label="Зріст" value={user.height} unit="см" onClick={() => setEditingField('height')} />
                        <ParamBlock icon="🎂" label="Вік" value={user.age} unit="р" onClick={() => setEditingField('age')} />
                        <ParamBlock icon="🧬" label="Стать" value={user.gender === 'male' ? 'Чоловік' : 'Жінка'} onClick={() => setEditingField('gender')} />
                    </div>
                </div>

                <div className={styles.section}>
                    <p className={styles.sectionTitle}>СПОСІБ ЖИТТЯ</p>
                    <div className={styles.paramsCard}>
                        <ParamBlock icon="🏋️‍♂️" label="Активність" value={activityLevel} onClick={() => setEditingField('activity_level')} />
                        <ParamBlock icon="🎯" label="Ціль" value={goal} onClick={() => setEditingField('goal')} />
                    </div>
                </div>

                <Toolbar
                    activeTab="profile"
                    onScanClick={() => setIsScanModalActive(true)}
                />

                <AIModalMenu
                    isOpen={isScanModalActive}
                    onClose={() => setIsScanModalActive(false)}
                />

                <EditProfileModal
                    key={editingField ?? 'closed'}
                    isOpen={!!editingField}
                    onClose={() => setEditingField(null)}
                    field={editingField}
                    currentValue={editingField ? user[editingField as keyof User] : ''}
                    onSave={handleSaveParam}
                />
            </main>
        </div>
    );
}

export default ProfilePage;