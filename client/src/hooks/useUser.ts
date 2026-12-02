import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { getMe } from '../api/userService.ts';
import type { User } from '../types/UserType.ts';

export const USER_QUERY_KEY = ['user'];

export const useUser = (redirectIfMissing = true) => {
    const navigate = useNavigate();

    const query = useQuery<User>({
        queryKey: USER_QUERY_KEY,
        queryFn: getMe,
        retry: (failureCount, error) => !(isAxiosError(error) && error.response?.status === 404) && failureCount < 2,
    });

    const isMissing = isAxiosError(query.error) && query.error.response?.status === 404;

    useEffect(() => {
        if (redirectIfMissing && isMissing) {
            navigate('/', { replace: true });
        }
    }, [redirectIfMissing, isMissing, navigate]);

    return query;
};