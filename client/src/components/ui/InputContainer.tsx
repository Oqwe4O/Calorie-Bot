import ArrowIcon from '../../assets/arrow2.png';

interface InputContainerProps {
    label: string;
    text: string;
    value: number;
    onChange: (value: number) => void;
}

function InputContainer({label, text, value, onChange} : InputContainerProps) {


    return(
        <div className="input-card">
            <span className="input-label">{label}</span>
            
            <div className="input-controls">

                <button className="control-btn left" onClick={() => onChange(value - 1)}>
                    <img src={ArrowIcon} alt="Зменшити" className="theme-icon" />
                </button>
                
                <div className="value-display">
                    <span className="number">{value}</span>
                    <span className="unit">{text}</span>
                </div>
                
                <button className="control-btn right" onClick={() => onChange(value + 1)}>
                    <img src={ArrowIcon} alt="Збільшити" className="theme-icon" />
                </button>
            </div>
        </div>
    )
}

export default InputContainer;