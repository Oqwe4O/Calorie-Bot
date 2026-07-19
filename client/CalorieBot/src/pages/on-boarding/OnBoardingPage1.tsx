import InputContainer from "../../components/InputContainer.tsx"
import SexContainer from "../../components/SexContainer.tsx"
import { useOnBoardingStore } from "../../store/useOnBoardingStore.ts"
import { useNavigate } from "react-router-dom"
import '../../styles/OnBoardingPage1.scss'

function OnBoardingPage1() {

    const { gender, age, weight, height, setField } = useOnBoardingStore();
    const navigate = useNavigate();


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

                <button className="next-button" onClick={() => navigate('/OnBoardingPage2')}>
                    Далі ➔
                </button>
            </main>
        </div>
    )
}

export default OnBoardingPage1