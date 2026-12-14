import PropTypes from "prop-types";
import { levelObject, checkLevel } from "../../../data/cardsData.js";

// Placeholder for the level card, not finished yet
function LevelCard({cursus = "", xp = ""}) {
    const level = xp / 1000
    const title = levelObject[checkLevel(level)]

    return (
        <div>
            {}
            <h3></h3>
        </div>
    );
}

LevelCard.propTypes = {
    cursus: PropTypes.string,
    xp:     PropTypes.string,
}

export default LevelCard;