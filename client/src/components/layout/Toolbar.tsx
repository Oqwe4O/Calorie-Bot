import { useNavigate } from "react-router-dom";
import styles from "../../styles/layout/Toolbar.module.scss";
import activeIconHome from "../../assets/icon-home-active.svg";
import iconHome from "../../assets/icon-home.svg";
import iconScan from "../../assets/icon-scan.svg";
import activeIconProfile from "../../assets/icon-profile-active.svg";
import iconProfile from "../../assets/icon-profile.svg";

interface ToolbarProps {
    activeTab: 'home' | 'profile';
    onScanClick: () => void;
}

export const Toolbar = ({ activeTab, onScanClick }: ToolbarProps) => {
    const navigate = useNavigate();

    return (
        <nav className={styles.bottomToolbar}>
            <button className={`${styles.toolbarItem} ${activeTab === 'home' ? styles.active : ''}`} onClick={() => navigate('/dashboard')}>
                <img src={activeTab === 'home' ? activeIconHome : iconHome} alt="Головна" className={styles.toolbarIcon} />
                <span>Головна</span>
            </button>

            <button className={`${styles.toolbarItem} ${styles.scanWrapper}`} onClick={onScanClick}>
                <div className={styles.scanCircle}>
                    <img src={iconScan} alt="ШІ-скан" className={styles.scanIcon} />
                </div>
                <span className={styles.scanText}>ШІ-скан</span>
            </button>

            <button className={`${styles.toolbarItem} ${activeTab === 'profile' ? styles.active : ''}`} onClick={() => navigate('/profile')}>
                <img src={activeTab=== 'profile' ? activeIconProfile : iconProfile} alt="Профіль" className={styles.toolbarIcon} />
                <span>Профіль</span>
            </button>
        </nav>
    );
};