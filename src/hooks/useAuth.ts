import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authApi } from '@/api/auth.api';
import { useAuthStore } from '@/stores/authStore';
import { queryKeys } from '@/constants/queryKeys';
import { ROUTES } from '@/constants/routes';
import { notify } from '@/services/notification.service';
import type { LoginRequest } from '@/types/auth.types';

export function useAuth() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { setUser, setTokens, logout, isAuthenticated, accessToken } = useAuthStore();

  const meQuery = useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: async () => {
      const { data } = await authApi.getMe();
      setUser(data);
      return data;
    },
    enabled: isAuthenticated && !!accessToken,
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });

  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginRequest) => {
      const { data } = await authApi.login(credentials);
      return data;
    },
    onSuccess: async (tokens) => {
      setTokens(tokens.access, tokens.refresh);
      const { data: user } = await authApi.getMe();
      setUser(user);
      notify.success('Login successful');
      navigate(ROUTES.MAP);
    },
    onError: () => {
      notify.error('Login failed', 'Invalid email or password');
    },
  });

  const handleLogout = () => {
    logout();
    queryClient.clear();
    navigate(ROUTES.LOGIN);
  };

  return {
    user: meQuery.data ?? null,
    isLoading: meQuery.isLoading,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    logout: handleLogout,
  };
}
