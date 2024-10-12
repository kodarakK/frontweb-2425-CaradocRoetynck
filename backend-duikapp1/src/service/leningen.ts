import { LENINGEN } from '../data/mock_data';

export const getAll = () => {
    return LENINGEN;
};

export const getById = (id: number) => {
    return LENINGEN.filter((lening) => lening.idItem === id)[0];
};
