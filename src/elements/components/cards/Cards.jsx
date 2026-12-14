import styles from '../../../styles/components/Card.module.css';
import PropTypes from 'prop-types';

// Small card showing a name and a number, optionally the cursus
function Card({Name = "Default", Number = "#0", Cursus = "", Start = "", End = ""}) {
    return (
        <div className={styles.card_container}>
            <div className={styles.card}>
                <h2 className={styles.card_title}>{Name} {Number}</h2>
                {Cursus.length > 0 && <p className={styles.card_cursus}>in Cursus {Cursus}</p>}
            </div>
        </div>
    );
}

Card.propTypes = {
    Name:   PropTypes.string,
    Number: PropTypes.string,
    Cursus: PropTypes.string,
    Start:  PropTypes.string,
    End:    PropTypes.string,
}

export default Card;