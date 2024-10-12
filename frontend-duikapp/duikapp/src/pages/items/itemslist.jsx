import { useState } from 'react';
import { ITEMS } from '../../data/mockdata';
import Item from '../../components/items/item';

const ItemsList = () => {
  const [items, setItems] = useState(ITEMS);

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div>
      {items.sort((a, b) => a.date - b.date).map((item) => (
        <div key={item.id}>
          <Item
            {...item}
            onDelete={handleDelete}
          />
        </div>
      ))}
    </div>
  );
};

export default ItemsList;
