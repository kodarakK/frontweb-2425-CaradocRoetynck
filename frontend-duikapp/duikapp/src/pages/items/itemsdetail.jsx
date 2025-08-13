import Fles from "../../components/items/fles";
import Item from "../../components/items/item";
import Jacket from "../../components/items/jacket";
import Ontspanner from "../../components/items/ontspanner";
import { Link } from "react-router-dom";

const ItemDetail = ({
  id,
  type,
  maat,
  liter,
  druk,
  isNitrox,
  isJeugd,
  isOctopus,
}) => {
  return (
    <>
      {type.toLowerCase() === "ontspanner" ? (
        <Ontspanner {...{ druk, id, isJeugd, isNitrox, isOctopus }} />
      ) : type.toLowerCase() === "fles" ? (
        <Fles {...{ liter, druk, isNitrox, isJeugd }} />
      ) : type.toLowerCase() === "jacket" ? (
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
              <Link to={`/leningen/edit/${id}`} className="btn btn-primary">
                Leen uit
              </Link>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default ItemDetail;
