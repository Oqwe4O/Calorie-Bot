import InputContainer from "../../components/ui/InputContainer.tsx"
import SexContainer from "../../components/ui/SexContainer.tsx"
import { useOnBoardingStore } from "../../store/useOnBoardingStore.ts"
import { useNavigate } from "react-router-dom"
import { useTelegramBackButton } from "../../hooks/useTelegramBackButton.ts"
import '../../styles/pages/OnboardingPage.scss'

function ParamsPage() {

    const { gender, age, weight, height, setField } = useOnBoardingStore();
    const navigate = useNavigate();
    useTelegramBackButton(() => navigate('/'));

    const handleSubmit = () => {
        if (!gender) {
            return;
        }
        navigate('/onboarding/activity');
    }


    return (
        <div className="onboarding-container">
            <header>
                <div className="header-top">
                    <div className="steps-indicator">
                        <span className="step active"></span>
                        <span className="step"></span>
                        <span className="step"></span>
                    </div>
                    <button className="back-btn" onClick={() => navigate('/')}>Назад</button>
                </div>
                <div className="header-titles">
                    <h1>Ваші дані</h1>
                    <p>Допоможіть нам розрахувати ваші потреби</p>
                </div>
            </header>
            
            <main>
                <h3 className="section-title">Стать</h3>
                <div className='onboarding-sex-input'>
                    <SexContainer 
                        emoji="👨" 
                        text="Чоловік" 
                        isActive={gender === 'male'}
                        onClick={() => setField('gender', 'male')}
                    />
                    <SexContainer 
                        emoji="👩" 
                        text="Жінка" 
                        isActive={gender === 'female'}
                        onClick={() => setField('gender', 'female')}
                    />
                </div>
                
                <div className='onboarding-inputs'>
                    <InputContainer 
                        label="Вік" 
                        text="років" 
                        value={age} 
                        onChange={(val) => setField('age', val)} 
                    />
                    <InputContainer 
                        label="Вага" 
                        text="кг" 
                        value={weight} 
                        onChange={(val) => setField('weight', val)} 
                    />
                    <InputContainer 
                        label="Зріст" 
                        text="см" 
                        value={height} 
                        onChange={(val) => setField('height', val)} 
                    />
                </div>

                <button className="next-button" onClick={handleSubmit} disabled={!gender}>
                    Далі ➔
                </button>
            </main>
        </div>
    )
}

export default ParamsPage