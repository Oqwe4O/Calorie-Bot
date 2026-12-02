import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage.tsx';
import ProfilePage from './pages/ProfilePage.tsx';
import WelcomePage from './pages/onboarding/WelcomePage.tsx';
import ParamsPage from './pages/onboarding/ParamsPage.tsx';
import ActivityPage from './pages/onboarding/ActivityPage.tsx';
import GoalPage from './pages/onboarding/GoalPage.tsx';
import { getWebApp } from './utils/telegram.ts';
import { useTelegramTheme } from './hooks/useTelegramTheme.ts';

function App() {
    useTelegramTheme();

    useEffect(() => {
        const webApp = getWebApp();
        webApp?.ready();
        webApp?.expand();
    }, []);

    return (
        <BrowserRouter>
            <Routes>
                <Route index element={<WelcomePage />} />
                <Route path="onboarding/params" element={<ParamsPage />} />
                <Route path="onboarding/activity" element={<ActivityPage />} />
                <Route path="onboarding/goal" element={<GoalPage />} />
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
