import Fles from '../../components/items/fles';
import Item from '../../components/items/item';
import Jacket from '../../components/items/jacket';
import Ontspanner from '../../components/items/ontspanner';
import { Link } from 'react-router-dom';
import { IoTrashOutline } from 'react-icons/io5';

const ItemDetail = ({
  id,
  type,
  maat,
  liter,
  druk,
  isNitrox,
  isJeugd,
  isOctopus,
  onDelete,
}) => {
  const handleDelete = () => {
    onDelete(id);
  };
  return (
    <>
      <div data-cy="item">
        {type.toLowerCase() === 'ontspanner' ? (
          <Ontspanner {...{ druk, id, isJeugd, isNitrox, isOctopus }} />
        ) : type.toLowerCase() === 'fles' ? (
          <Fles {...{ liter, druk, isNitrox, isJeugd }} />
        ) : type.toLowerCase() === 'jacket' ? (
          <Jacket {...{ maat, isJeugd }} />
        ) : null}
        <table>
          <tbody>
            <tr>
              <td>
                <Link
                  to={`/admin/inventaris/edit/${id}`}
                  className="btn btn-primary"
                >
                  Edit
                </Link>
              </td>
              <td>
                <Link to={`/leningen/edit/${id}`} className="btn btn-primary" data-cy="leen_uit_btn">
                  Leen uit
                </Link>
              </td>
              <td style={{ textAlign: 'right' }}>
                <span>
                  <button
                    data-cy="itemVerwijderKnop"
                    className="btn btn-danger clearfix"
                    onClick={handleDelete}
                  >
                    <IoTrashOutline />
                  </button>
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ItemDetail;
