import type { Meta, StoryObj } from '@storybook/react-vite';
import Profile from '../pages/ProfilePage';

const meta = {
    title: 'Pages/Profile',
    component: Profile,
    parameters: {

        layout: 'centered',
    },
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div style={{
                position: 'relative',
                width: '100vw',
                maxWidth: '402px',
                height: '800px',
                backgroundColor: '#F7F5F0',
                fontFamily: "'Inclusive Sans', sans-serif",
                transform: 'scale(1)',
                overflow: 'hidden',
                borderRadius: '32px',
                border: '8px solid #222',
                boxShadow: '0 24px 48px rgba(0,0,0,0.2)'
            }}>
                <div style={{
                    height: '100%',
                    overflowY: 'auto',
                    overflowX: 'hidden'
                }}>
                    <Story />
                </div>
            </div>
        ),
    ],
} satisfies Meta<typeof Profile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};