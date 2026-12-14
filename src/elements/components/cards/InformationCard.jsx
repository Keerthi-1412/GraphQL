import PropTypes from "prop-types";
import styles from "../../../styles/components/InformationCard.module.css";

// Personal details card
function InformationCard({ info = {} }) {
    return (
        <div className={styles.card}>
            <p>{info.firstName} {info.lastName}</p>
            <p>#{info.login}</p>

            <div className={styles['info-label']}>
                <p>Gender:</p>
                <span>{info.gender}</span>
            </div>

            <div className={styles['info-label']}>
                <p>Phone number:</p>
                <span>{info.phoneNumber}</span>
            </div>

            <div className={styles['info-label']}>
                <p>Date of birth:</p>
                <span>{info.dateOfBirth.split("T")[0]}</span>
            </div>
        </div>
    );
}

InformationCard.propTypes = {
    info: PropTypes.object,
};

export default InformationCard;
