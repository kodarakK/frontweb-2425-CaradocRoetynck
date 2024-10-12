import {USERS} from '../data/mock_data';

export const getAll = () => {
    return USERS;
};

export const getById = (id: number) => {
    return USERS.filter((user) => user.id === id)[0];
};
