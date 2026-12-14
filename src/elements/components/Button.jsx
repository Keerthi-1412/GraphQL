import styles from '../../styles/components/Button.module.css'
import PropTypes from 'prop-types';

function Button({ Name = "Button", Function = () => {} }) {
    return (
        <button onClick={Function} className={styles.button}>
            {Name}
        </button>
    );
}

Button.propTypes = {
    Function: PropTypes.func,
    Name:     PropTypes.string,
}

export default Button;
