import type { Meta, StoryObj } from '@storybook/react-vite';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import DashboardPage from '../pages/DashboardPage.tsx';
import { getLocalDate } from '../utils/dateUtils.ts';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: Infinity,
    },
  },
});

const meta: Meta<typeof DashboardPage> = {
  title: 'Pages/Dashboard',
  component: DashboardPage,
  parameters: {

    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
        <QueryClientProvider client={queryClient}>
          <MemoryRouter>
            <div style={{ maxWidth: '400px', margin: '0 auto', border: '1px solid #ccc', height: '100vh' }}>
              <Story />
            </div>
          </MemoryRouter>
        </QueryClientProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DashboardPage>;

export const Loading: Story = {
  decorators: [
    (Story) => {
      queryClient.clear();
      return <Story />;
    },
  ],
};

export const Loaded: Story = {
  decorators: [
    (Story) => {
      const today = getLocalDate();

      queryClient.setQueryData(['user'], {
        id: 'fake-uuid-1234-5678',
        calorie_goal: 2400,
        protein_goal: 180,
        carbs_goal: 240,
        fats_goal: 80,
      });

      queryClient.setQueryData(['daily_log', today], {
        total_calories: 1450,
        total_protein: 95,
        total_carbs: 160,
        total_fats: 48,
        meals: [],
      });

      return <Story />;
    },
  ],
};

export const EmptyDay: Story = {
  decorators: [
    (Story) => {
      const today = getLocalDate();

      queryClient.setQueryData(['user'], {
        id: 'fake-uuid-1234-5678',
        calorie_goal: 2000,
      });

      queryClient.setQueryData(['daily_log', today], { total_calories: 0, meals: [] });

      return <Story />;
    },
  ],
};