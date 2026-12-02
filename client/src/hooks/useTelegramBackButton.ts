import { useEffect, useRef } from 'react';
import { getWebApp } from '../utils/telegram.ts';

export const useTelegramBackButton = (onBack: () => void) => {
    const onBackRef = useRef(onBack);

    useEffect(() => {
        onBackRef.current = onBack;
    }, [onBack]);

    useEffect(() => {
        const backButton = getWebApp()?.BackButton;
        if (!backButton) return;

        const handleClick = () => onBackRef.current();

        backButton.onClick(handleClick);
        backButton.show();

        return () => {
            backButton.offClick(handleClick);
            backButton.hide();
        };
    }, []);
};
