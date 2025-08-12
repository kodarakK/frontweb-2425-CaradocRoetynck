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
          <Jacket {...{ maat, isJeugd }} />
          <table>
            <tbody>
              <tr>
                <td>
                  <Link to={`/admin/inventaris/edit/${id}`} className='btn btn-primary'>Edit</Link>
                </td>
                <td>
                  <Link to={`/leningen/add/${id}`} className='btn btn-primary'>Leen uit</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </>
      );
    }

    case 'fles': {
      return (
        <>
          <Fles {...{ liter, druk, isNitrox, isJeugd }} />
          <table>
            <tbody>
              <tr>
                <td>
                  <Link to={`/admin/inventaris/edit/${id}`} className='btn btn-primary'>Edit</Link>
                </td>
                <td>
                  <Link to={`/leningen/add/${id}`} className='btn btn-primary'>Leen uit</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </>
      );
    }

    case 'ontspanner': {
      return (
        <>
          <Ontspanner {...{ druk, id, isJeugd, isNitrox, isOctopus }} />
          <table>
            <tbody>
              <tr>
                <td>
                  <Link to={`/admin/inventaris/edit/${id}`} className='btn btn-primary'>Edit</Link>
                </td>
                <td>
                  <Link to={`/leningen/add/${id}`} className='btn btn-primary'>Leen uit</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </>
      );
    }

    default: {
      return (
        <>
          <Item {...{ id, type, maat, liter, druk, isNitrox, isJeugd, isOctopus }} />
          <table>
            <tbody>
              <tr>
                <td>
                  <Link to={`/admin/inventaris/edit/${id}`} className='btn btn-primary'>Edit</Link>
                </td>
                <td>
                  <Link to={`/leningen/edit/${id}`} className='btn btn-primary'>Leen uit</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </>
      );
    }

  }

};

export default ItemsDetail;
