import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo1 from '../../assets/Logo1.png';
import Logo2 from '../../assets/Logo4.png';
import Logo3 from '../../assets/Logo3.png';
import checkIcon from '../../assets/checkIcon.png';
import '../../styles/Onboarding.scss';


function OnBoarding() {

    const [step, setStep] = useState<'start' | 'animation' | 'complete'>('start');
    const navigate = useNavigate();

    const features = [
        "Персональні цілі з калорій",
        "Щоденний журнал їжі",
        "Облік макроелементів",
        "Зручний AI-помічник",
        "Швидке сканування їжі"
    ];

    useEffect(() => {
        const animationTimer = setTimeout(() => {
            setStep('animation');
        }, 1500);
        
        const completeTimer = setTimeout(() => {
            setStep('complete');
        }, 2000);

        return () => {
            clearTimeout(animationTimer);
            clearTimeout(completeTimer);
        }
    }, []);

    return (
        <div className='onboarding-main-card'>
                {step !== 'complete' && (
                    <div className={`start-screen ${step === 'animation' ? 'animate' : ''}`}>
                        <img src={Logo1} alt="Logo" className="logo" />
                    </div>
                )}

                <div className={`welcome-screen ${step === 'complete' ? 'fade-in' : 'hidden'}`}>
                    <div className='welcome-header'>
                        <h1 className="main-title">
                            Ласкаво просимо до <br />
                            <span className="text-green">CalorieBot</span>
                        </h1>
                        <p className='description'>Ваш персональний помічник із харчування. Ми налаштуємо план під вас за 1 хвилину.</p>
                    </div>

                    <div className='features-list'>
                        {features.map((text, index) => (
                            <div key={index} className='feature-item'>
                                <img src={checkIcon} alt='check' className='check-icon' />
                                <p>{text}</p>
                            </div>
                        ))}
                    </div>

                    <div className='logo-container'>
                        <img src={Logo2} alt='Logo' className='leaf-logo'/>
                    </div>

                    <button className='start-button' onClick={() => navigate('/OnBoardingPage1')}>Розпочати</button>

                    <img src={Logo3} alt='Logo' className='bottom-logo' />
                </div>
        </div>
    );
};

export default OnBoarding;