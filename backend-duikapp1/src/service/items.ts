import { ITEMS } from '../data/mock_data';

export const getAll = () => {
  return ITEMS;
};

export const getById = (id: number) => {
  return ITEMS.filter((item) => item.id === id)[0];
};

export const create = ({id, type, maat, liter,druk, isNitrox, isJeugd, isOctopus}: any) => {
  const existingItem = ITEMS.find((item) => item.id === id);

  if (existingItem)
    throw new Error('Item exists');

  const maxId = Math.max(...ITEMS.map((i) => i.id));

  const newItem = {
    id: maxId + 1,
    type,
    maat,
    liter,
    druk,
    isNitrox,
    isJeugd,
    isOctopus,
  };
  ITEMS.push(newItem);
  return newItem;
};

export const updateById = (id: number, {type, maat, liter,druk, isNitrox, isJeugd, isOctopus}: any) => {
  const item = ITEMS.find((item) => item.id === id);

  if (!item)
    throw new Error('Item not found');

  const index = ITEMS.findIndex((i) => i.id === id);
  const updatedItem = {
    id: id,
    type: type,
    maat: maat,
    liter: liter,
    druk: druk,
    isNitrox: isNitrox,
    isJeugd: isJeugd,
    isOctopus: isOctopus,
  };

  ITEMS[index] = updatedItem;

  return updatedItem;
};

export const deleteById = (id: number) => {
  const item = ITEMS.find((item) => item.id === id);

  if (!item)
    throw new Error('Item not found');

  const index = ITEMS.findIndex((i) => i.id === id);
  ITEMS.splice(index, 1);
};
