import { useOnBoardingStore } from "../../store/useOnBoardingStore.ts";
import { useNavigate } from "react-router-dom";
import { useTelegramBackButton } from "../../hooks/useTelegramBackButton.ts"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser } from "../../api/userService.ts";
import '../../styles/pages/GoalPage.scss';
import GoalCard from "../../components/ui/GoalCard.tsx";
import { useMemo } from 'react'
import {calculateCalories} from "../../utils/calorieCalculation.ts";
import { USER_QUERY_KEY } from "../../hooks/useUser.ts";

function GoalPage() {
    const onboardingData = useOnBoardingStore();
    const { goal, setField } = onboardingData;
    const navigate = useNavigate();
    useTelegramBackButton(() => navigate('/onboarding/activity'));
    const queryClient = useQueryClient();

    const { mutate, isPending, isError } = useMutation({
        mutationFn: createUser,
        onSuccess: (user) => {
            queryClient.setQueryData(USER_QUERY_KEY, user);
            navigate('/dashboard', { replace: true });
        },
        onError: (error) => {
            console.log(error);
        }
    });

    const handleSubmit = () => {
        if (!goal) return;

        mutate({
            gender: onboardingData.gender,
            age: onboardingData.age,
            weight: onboardingData.weight,
            height: onboardingData.height,
            activityLevel: onboardingData.activityLevel,
            goal: onboardingData.goal
        });
    };

    const previewCalories = useMemo(() => {
        return calculateCalories({
            weight: onboardingData.weight,
            height: onboardingData.height,
            age: onboardingData.age,
            gender: onboardingData.gender,
            activityLevel: onboardingData.activityLevel,
            goal: onboardingData.goal,
        });
    }, [onboardingData]);

    return (
        <div className="onboarding-container">
            <header>
                <div className="header-top">
                    <div className="steps-indicator">
                        <span className="step"></span>
                        <span className="step"></span>
                        <span className="step active"></span>
                    </div>
                    <button className="back-btn" onClick={() => navigate('/onboarding/activity')}>Назад</button>
                </div>
                <div className="header-titles">
                    <h1>Ваша мета</h1>
                    <p>Чого Ви хочете досягти?</p>
                </div>
            </header>

            <main>
                <div className='goal-selections'>
                    <GoalCard
                        icon="📉"
                        title="Схуднення"
                        description="Дефіцит калорій"
                        isActive={goal === 'lose'}
                        variant="lose"
                        onClick={() => setField('goal', 'lose')}
                    />

                    <GoalCard
                        icon="⚖️"
                        title="Підтримка ваги"
                        description="Зберегти поточну вагу"
                        isActive={goal === 'maintain'}
                        variant="maintain"
                        onClick={() => setField('goal', 'maintain')}
                    />

                    <GoalCard
                        icon="📈"
                        title="Набір маси"
                        description="Профіцит калорій"
                        isActive={goal === 'gain'}
                        variant="gain"
                        onClick={() => setField('goal', 'gain')}
                    />
                </div>

                {goal && (
                    <div className="daily-norm-block fade-in">
                        <p className="norm-label">Ваша щоденна норма</p>
                        <div className="norm-value">
                            <strong>{previewCalories}</strong> ккал
                        </div>
                        <p className="norm-hint">Розраховано за формулою Міффліна-Сан Жора</p>
                    </div>
                )}

                {isError && <p className="error-text">Не вдалося зберегти профіль. Спробуйте ще раз.</p>}

                <button
                    className="submit-gradient-btn"
                    onClick={handleSubmit}
                    disabled={isPending || !goal}
                >
                    {isPending ? 'Налаштовуємо...' : 'Далі ➔'}
                </button>
            </main>
        </div>
    );
}

export default GoalPage;