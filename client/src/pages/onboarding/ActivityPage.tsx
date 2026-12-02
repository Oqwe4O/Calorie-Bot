import { useOnBoardingStore } from "../../store/useOnBoardingStore.ts"
import { useNavigate } from "react-router-dom"
import { useTelegramBackButton } from "../../hooks/useTelegramBackButton.ts"
import SelectionContainer from "../../components/ui/SelectionContainer.tsx"
import '../../styles/pages/OnboardingPage.scss'


function ActivityPage() {

    const onboardingData = useOnBoardingStore();
    const { activityLevel, setField } = onboardingData;

    const navigate = useNavigate();
    useTelegramBackButton(() => navigate('/onboarding/params'));

    const handleSubmit = () => {
        if (!activityLevel) {
            return;
        }
        navigate('/onboarding/goal');
    }

    return (
        <div className="onboarding-container">
            <header>
                <div className="header-top">
                    <div className="steps-indicator">
                        <span className="step"></span>
                        <span className="step active"></span>
                        <span className="step"></span>
                    </div>
                    <button className="back-btn" onClick={() => navigate('/onboarding/params')}>Назад</button>
                </div>
                <div className="header-titles">
                    <h1>Рівень активності</h1>
                    <p>Оберіть, що найкраще описує ваш спосіб життя</p>
                </div>
            </header>

            <main>
                <div className='onboarding-selections'>
                    <SelectionContainer
                        emoji="🪑"
                        label="Сидячий"
                        text="Офісна робота, мало руху"
                        isActive={activityLevel === 'sedentary'}
                        onClick={() => setField('activityLevel', 'sedentary')}
                    />
                    <SelectionContainer
                        emoji="🚶"
                        label="Легка активність"
                        text="Прогулянки, 1–2 тренування/тиж"
                        isActive={activityLevel === 'light'}
                        onClick={() => setField('activityLevel', 'light')}
                    />
                    <SelectionContainer
                        emoji="🏋️"
                        label="Помірна активність"
                        text="Тренування 2–3 рази на тиждень"
                        isActive={activityLevel === 'moderate'}
                        onClick={() => setField('activityLevel', 'moderate')}
                    />
                    <SelectionContainer
                        emoji="🔥"
                        label="Висока активність"
                        text="Щоденні тренування або важка праця"
                        isActive={activityLevel === 'high'}
                        onClick={() => setField('activityLevel', 'high')}
                    />
                </div>

                <button className="next-button" onClick={handleSubmit} disabled={!activityLevel}>
                    Далі ➔
                </button>
            </main>
        </div>
    )
}

export default ActivityPage;