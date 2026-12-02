interface SexContainerProps {
    emoji: string;
    text: string;
    isActive: boolean;
    onClick: () => void;
}

function SexContainer({emoji, text, isActive, onClick}: SexContainerProps) {
    return (
        <button 
            className={`sex-card ${isActive ? 'active' : ''}`} 
            onClick={onClick}>
            <span className="emoji">{emoji}</span>
            <span className="text">{text}</span>
        </button>
    )
}

export default SexContainer;