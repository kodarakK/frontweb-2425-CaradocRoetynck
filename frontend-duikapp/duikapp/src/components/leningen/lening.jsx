import { Link } from 'react-router-dom';
import ItemsDetail from '../../pages/items/itemsdetail';
import Item from '../../components/items/item';
import LeningItemsdetail from '../../pages/leningen/leningItemsdetail';

const Lening = ({ lening, onDelete }) => {
  const handleDelete = () => {
    console.log(lening);
    onDelete(lening.id);
  };
  // console.log(lening.User);

  return (
    <div>
      <h2>
        {lening.User.firstName} {lening.User.lastName}
      </h2>
      {/* <Item {...lening.lening.Item} /> */}
      <LeningItemsdetail {...lening.Item} />
      <p>{lening.startDate}</p>
      <button className='btn btn-primary' onClick={handleDelete}>
        verwijder
      </button>
    </div>
  );
};

export default Lening;
