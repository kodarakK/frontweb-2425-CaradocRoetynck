import { ITEMS } from '../data/mock_data';

export const getAll = () => {
  return ITEMS;
};

export const getById = (id: number) => {
    return ITEMS.filter((item) => item.id === id)[0];
};
