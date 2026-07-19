import './App.css';
import './styles/Dashboard.scss';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import OnBoarding from './pages/on-boarding/OnBoarding.tsx';
import OnBoardingPage1 from './pages/on-boarding/OnBoardingPage1.tsx';
import OnBoardingPage2 from './pages/on-boarding/OnBoardingPage2.tsx';

// eslint-disable-next-line @typescript-eslint/ban-ts-comment, @typescript-eslint/no-explicit-any
const WebApp = (window as any).Telegram?.WebApp;

function App() {

  useEffect(() => {
    if (WebApp && WebApp.platform !== 'unknown') {
      WebApp.ready();
      WebApp.expand();
      console.log("Telegram WebApp успішно ініціалізовано!");
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/' element={<OnBoarding />} />
        <Route path='/OnBoardingPage1' element={<OnBoardingPage1 />} />
        <Route path='/OnBoardingPage2' element={<OnBoardingPage2 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;