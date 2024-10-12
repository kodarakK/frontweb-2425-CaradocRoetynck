import { Link } from 'react-router-dom';

const Item = ({id, type, maat, liter, isNitrox, isJeugd, isOctopus, onDelete}) => {
    const handleDelete = () => {
        onDelete(id);
    };

    return (
        <div>
            <h2>{type}</h2>
            <p>Maat: {maat}</p>
            <p>Liter: {liter}</p>
            <p>Nitrox: {isNitrox}</p>
            <p>Jeugd: {isJeugd}</p>
            <p>Octopus: {isOctopus}</p>
            <Link to={`/item/${id}`}/>
            <button className='btn btn-primary' onClick={handleDelete}>
              verwijder
            </button>
        </div>
    );
};

export default Item;
