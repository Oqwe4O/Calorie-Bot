export interface TelegramWebApp {
    initData?: string;
    platform?: string;
    colorScheme?: 'light' | 'dark';
    ready: () => void;
    expand: () => void;
    onEvent: (event: string, handler: () => void) => void;
    offEvent: (event: string, handler: () => void) => void;
    setHeaderColor?: (color: string) => void;
    setBackgroundColor?: (color: string) => void;
    showConfirm?: (message: string, callback: (confirmed: boolean) => void) => void;
    BackButton?: {
        show: () => void;
        hide: () => void;
        onClick: (handler: () => void) => void;
        offClick: (handler: () => void) => void;
    };
}

export const getWebApp = (): TelegramWebApp | null => {
    const webApp = (window as Window & { Telegram?: { WebApp?: TelegramWebApp } }).Telegram?.WebApp;

    if (!webApp || webApp.platform === 'unknown') {
        return null;
    }

    return webApp;
};

export const confirmAction = (message: string): Promise<boolean> => {
    const webApp = getWebApp();

    if (webApp?.showConfirm) {
        return new Promise((resolve) => webApp.showConfirm!(message, resolve));
    }

    return Promise.resolve(window.confirm(message));
};
