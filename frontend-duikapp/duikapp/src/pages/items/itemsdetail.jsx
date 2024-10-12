import {useParams} from 'react-router-dom';
import { ITEMS } from '../../data/mockdata';

const ItemsDetail = () => {
  const {id} = useParams();

  const idAsNumber = Number(id);

  const item = ITEMS.find((i) => i.id === idAsNumber);

  // if (!item) {
  //   return <h2>Item {id} not found!</h2>;
  // }

  switch (item.type.toLowerCase()) {
    case 'jacket': {
      return (
        <>
        <h3>{item.type}</h3>
        <p>{item.maat}</p>
        <p>{item.isJeugd?'jeugd':'volwassen'}</p>
        </>
      )
    }

    case 'fles': {
      return (
        <>
        <h3>{item.type}</h3>
          <p>aantal liter: {item.liter}l</p>
        <p>{item.isJeugd?'jeugd':'volwassen'} fles</p>
        </>
      )
    }

  } 

};

export default ItemsDetail;
