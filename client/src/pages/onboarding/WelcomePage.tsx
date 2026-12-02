import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo1 from '../../assets/Logo1.png';
import Logo3 from '../../assets/Logo3.png';
import Logo4 from '../../assets/Logo4.png';
import FoodBg from '../../assets/Background.webp';
import '../../styles/pages/WelcomePage.scss';
import { useUser } from '../../hooks/useUser.ts';

function WelcomePage() {
    const [step, setStep] = useState<'start' | 'animation' | 'complete'>('start');
    const navigate = useNavigate();
    const { data: user } = useUser(false);

    useEffect(() => {
        if (user) {
            navigate('/dashboard', { replace: true });
        }
    }, [user, navigate]);

    const features = [
        { icon: '🎯', text: 'Персональна норма калорій' },
        { icon: '📊', text: 'Облік білків, жирів і вуглеводів' },
        { icon: '🤖', text: 'ШІ-розпізнавання страв за фото' },
        { icon: '📅', text: 'Щоденний журнал харчування' }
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

                <div
                    className="hero-section"
                    style={{ backgroundImage: `url(${FoodBg})` }}
                >
                    <div className="hero-overlay"></div>
                    <div className="hero-content">
                        <img src={Logo3} alt="Leaf Logo" className="hero-leaf" />
                        <h1 className="hero-title">CalorieBot</h1>
                        <p className="hero-subtitle">Персональний помічник із харчування</p>
                    </div>
                </div>

                <div className="content-card">
                    <div className='welcome-header'>
                        <h2 className="main-title">
                            Ваш раціон — під контролем, ваші цілі — в пріоритеті
                        </h2>
                        <p className='description'>
                            Налаштуємо персональний план харчування за 1 хвилину.
                        </p>
                    </div>

                    <div className='features-list'>
                        {features.map((item, index) => (
                            <div key={index} className='feature-item'>
                                <div className="feature-left">
                                    <div className="feature-icon-box">{item.icon}</div>
                                    <p>{item.text}</p>
                                </div>
                                <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="#3A7D44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                            </div>
                        ))}
                    </div>

                    <div className='logo-container'>
                        <img src={Logo4} alt='Mascot' className='mascot-logo'/>
                    </div>

                    <button className='start-button' onClick={() => navigate('/onboarding/params')}>
                        Розпочати ➔
                    </button>
                </div>
            </div>
        </div>
    );
}

export default WelcomePage;