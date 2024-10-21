import { Link } from 'react-router-dom';
import ItemsDetail from '../../pages/items/itemsdetail';

const Lening = ({id, user, item, vanDate, onDelete}) => {
  const handleDelete = () => {
    onDelete(id);
  }

  return (
    <div>
      <h2>{user.voornaam} {user.achternaam}</h2>
      <ItemsDetail {...item} />
      <p>{vanDate}</p>
      <button className="btn btn-primary" onClick={handleDelete}>
        verwijder
      </button>
    </div>
  );
};

export default Lening;