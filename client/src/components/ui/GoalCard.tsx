interface GoalCardProps {
    icon: string;
    title: string;
    description: string;
    isActive: boolean;
    variant: 'lose' | 'maintain' | 'gain';
    onClick: () => void;
}

const GoalCard = ({ icon, title, description, isActive, variant, onClick }: GoalCardProps) => {
    return (
        <div
            className={`goal-card ${isActive ? `active ${variant}` : ''}`}
            onClick={onClick}
        >
            <div className="icon-wrapper">{icon}</div>
            <div className="text-wrapper">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    );
};

export default GoalCard;