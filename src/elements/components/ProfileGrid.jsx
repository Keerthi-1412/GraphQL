import styles from '../../styles/responsiveness/ProfileGrid.module.css';

// Responsive grid that holds the profile cards
const CardGrid = ({ children }) => {
    return (
        <div className={styles.cardGrid}>
            {children}
        </div>
    );
};

export default CardGrid;
