import { Link } from 'react-router-dom';
import './itemcss.css'

const Item = ({ id, type, maat, liter, druk, isNitrox, isJeugd, isOctopus }) => {
    return (
        <div>
            <h2>{type}</h2>
            {maat ? <p>Maat: {maat}</p> : null}
            {liter ? <p>Liter: {liter}</p> : null}
            {druk ? <p>druk: {druk}</p> : null}
            {isNitrox ? <p>Nitrox: {isNitrox}</p> : null}
            <p>Jeugd: {isJeugd?'ja':'nee'}</p>
            {isOctopus ? <p>Octopus: {isOctopus}</p> : null}
        </div>
    );
};

export default Item;
