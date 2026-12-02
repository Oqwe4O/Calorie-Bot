import { useEffect } from 'react';
import { getWebApp } from '../utils/telegram.ts';

const LIGHT_BG = '#F7F5F0';

export const useTelegramTheme = () => {
    useEffect(() => {
        const webApp = getWebApp();
        const media = window.matchMedia('(prefers-color-scheme: dark)');

        const applyTheme = () => {
            const theme = webApp?.colorScheme ?? (media.matches ? 'dark' : 'light');
            document.documentElement.dataset.theme = theme;

            try {
                const color = theme === 'dark' ? 'secondary_bg_color' : LIGHT_BG;
                webApp?.setHeaderColor?.(color);
                webApp?.setBackgroundColor?.(color);
            } catch {
                return;
            }
        };

        applyTheme();

        if (webApp) {
            webApp.onEvent('themeChanged', applyTheme);
            return () => webApp.offEvent('themeChanged', applyTheme);
        }

        media.addEventListener('change', applyTheme);
        return () => media.removeEventListener('change', applyTheme);
    }, []);
};
