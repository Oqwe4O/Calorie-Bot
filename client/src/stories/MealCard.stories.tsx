import type { Meta, StoryObj } from '@storybook/react-vite';
import { MealCard } from '../components/ui/MealCard';
import type { Meal } from '../types/MealType.ts';

const meal = (id: string, name: string, calories: number): Meal => ({ id, name, calories, daily_log_id: 'story', meal_type: 'lunch' });

const mockMeals: Meal[] = [
    meal('1', 'Борщ український', 250),
    meal('2', 'Шматок житнього хліба', 100),
    meal('3', 'Сметана (20г)', 40),
];

const meta = {
    title: 'Dashboard/MealCard',
    component: MealCard,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div style={{
                width: '100vw',
                maxWidth: '402px',
                minWidth: '320px',
                padding: '24px 20px',
                backgroundColor: 'var(--app-bg)',
                fontFamily: "'Inclusive Sans', sans-serif"
            }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof MealCard>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Default: Story = {
    args: {
        icon: '🥗',
        title: 'Обід',
        calories: '390 ккал',
        meals: mockMeals,
    },
};

export const Empty: Story = {
    args: {
        icon: '🍎',
        title: 'Перекус',
        calories: '0 ккал',
        meals: [],
    },
};

export const LotsOfMeals: Story = {
    args: {
        icon: '☀️',
        title: 'Сніданок',
        calories: '850 ккал',
        meals: [
            ...mockMeals,
            meal('4', 'Яєчня з 3 яєць', 300),
            meal('5', 'Бекон смажений', 150),
            meal('6', 'Кава з молоком', 60),
        ],
    },
};