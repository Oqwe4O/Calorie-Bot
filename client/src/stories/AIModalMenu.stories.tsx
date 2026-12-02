import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AIModalMenu } from '../components/sections/AIModalMenu';

const queryClient = new QueryClient();

const meta = {
    title: 'Dashboard/AIScanModal',
    component: AIModalMenu,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    args: {
        isOpen: true,
        onClose: () => console.log('Close clicked'),
    },
    decorators: [
        (Story) => (
            <QueryClientProvider client={queryClient}>
                <div style={{
                    position: 'relative',
                    width: '100vw',
                    maxWidth: '402px',
                    height: '874px',
                    backgroundColor: 'var(--app-bg)',
                    fontFamily: "'Inclusive Sans', sans-serif",
                    overflow: 'hidden',
                    borderRadius: '32px',
                    border: '8px solid #333'
                }}>
                    <Story />
                </div>
            </QueryClientProvider>
        ),
    ],
} satisfies Meta<typeof AIModalMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const ModalInteractiveWrapper = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <button
                onClick={() => setIsOpen(true)}
                style={{
                    padding: '16px 32px',
                    backgroundColor: '#3A7D44',
                    color: 'white',
                    border: 'none',
                    borderRadius: '16px',
                    fontSize: '16px',
                    fontWeight: 600,
                    cursor: 'pointer'
                }}
            >
                Натисни мене (ШІ-скан)
            </button>

            <AIModalMenu
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            />
        </div>
    );
};

export const Interactive: Story = {
    render: () => <ModalInteractiveWrapper />
};

export const StaticOpen: Story = {};
