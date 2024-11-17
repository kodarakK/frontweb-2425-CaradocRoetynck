import Fles from '../../components/items/fles';
import Item from '../../components/items/item';
import Jacket from '../../components/items/jacket';
import Ontspanner from '../../components/items/ontspanner';

const LeningItemsDetail = ({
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

  

  switch (type.toLowerCase()) {
    case 'jacket': {
      return (
        <>
          <Jacket {...{ maat, isJeugd }} />
        </>
      );
    }

    case 'fles': {
      return (
        <>
          <Fles {...{ liter, druk, isNitrox, isJeugd }} />
        </>
      );
    }

    case 'ontspanner': {
      return (
        <>
          <Ontspanner {...{ druk, id, isJeugd, isNitrox, isOctopus }} />
        </>
      );
    }

    default: {
      return (
        <>
          <Item
            {...{ id, type, maat, liter, druk, isNitrox, isJeugd, isOctopus }}
          />
        </>
      );
    }
  }
};

export default LeningItemsDetail;
