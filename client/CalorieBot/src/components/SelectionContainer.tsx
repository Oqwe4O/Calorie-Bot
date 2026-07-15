interface SelectionContainerProps {
    label: string;
    text: string;
    emoji: string;
    isActive: boolean;
    onClick: () => void;
}

function SelectionContainer({label, text, emoji, isActive, onClick} : SelectionContainerProps) {
    return (
        <div className={`selection-card ${isActive ? 'active' : ''}`} onClick={onClick}>
            <div className="emoji-box">
                <span className="emoji">{emoji}</span>
            </div>
            
            <div className="text-content">
                <span className="card-title">{label}</span>
                <span className="card-desc">{text}</span>
            </div>
        </div>
    )
}

export default SelectionContainer;