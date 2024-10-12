import { ACTIVITEITEN } from '../data/mock_data';

export const getAll = () => {
  return ACTIVITEITEN;
};

export const getById = (id: number) => {
  return ACTIVITEITEN.filter((activiteit) => activiteit.id === id)[0];
};
