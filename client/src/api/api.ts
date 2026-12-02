import axios from "axios";

type TelegramWebAppWindow = Window & {
    Telegram?: {
        WebApp?: {
            initData?: string;
        };
    };
};

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
    timeout: 30000,
})

api.interceptors.request.use((config) => {
    const initData = (window as TelegramWebAppWindow).Telegram?.WebApp?.initData;

    if (initData) {
        config.headers.Authorization = `tma ${initData}`;
    }

    return config;
})