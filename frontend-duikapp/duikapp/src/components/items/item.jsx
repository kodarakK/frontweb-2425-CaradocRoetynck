import { Link } from 'react-router-dom';
import './itemcss.css'

const Item = ({ id, type, maat, liter, druk, isNitrox, isJeugd, isOctopus }) => {
    return (
        <div>
            <h2>{type}</h2>
            <p>Maat: {maat}</p>
            <p>Liter: {liter}</p>
            <p>druk: {druk}</p>
            <p>Nitrox: {isNitrox}</p>
            <p>Jeugd: {isJeugd?'ja':'nee'}</p>
            <p>Octopus: {isOctopus}</p>
        </div>
    );
};

export default Item;
