import Fles from '../../components/items/fles';
import Item from '../../components/items/item';
import Jacket from '../../components/items/jacket';
import Ontspanner from '../../components/items/ontspanner';
import { Link } from 'react-router-dom';

const ItemsDetail = ({ id, type, maat, liter, druk, isNitrox, isJeugd, isOctopus, onDelete }) => {
  switch (type.toLowerCase()) {
    case 'jacket': {
      return (
        <>
          <Jacket {...{maat, isJeugd}} />
          <Link to={`/admin/inventaris/edit/${id}`} className='btn btn-primary'>Edit</Link>
        </>
      );
    }

    case 'fles': {
      return (
        <>
          <Fles {...{ liter, druk, isNitrox, isJeugd}} />
          <Link to={`/admin/inventaris/edit/${id}`} className='btn btn-primary'>Edit</Link>
        </>
      );
    }

    case 'ontspanner': {
      return (
        <>
          <Ontspanner {...{druk, id, isJeugd, isNitrox, isOctopus}} />
          <Link to={`/admin/inventaris/edit/${id}`} className='btn btn-primary'>Edit</Link>
        </>
      );
    }

    default: {
      return (
        <>
          <Item {...{id, type, maat, liter, druk, isNitrox, isJeugd, isOctopus}} />
          <Link to={`/admin/inventaris/edit/${id}`} className='btn btn-primary'>Edit</Link>
        </>
      );
    }

  }

};

export default ItemsDetail;
