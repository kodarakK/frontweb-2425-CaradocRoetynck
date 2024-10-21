import { LENINGEN, ITEMS, USERS } from '../data/mock_data';

export const getAll = () => {
    return LENINGEN;
};

export const getById = (id: number) => {
    return LENINGEN.filter((lening) => lening.id === id)[0];
};

export const create = ({id, idItem , idUser, vanDate, totDate}: any) => {
    const existingItem = ITEMS.find((item) => item.id === idItem);
    const existingUser = USERS.find((user) => user.id === idUser);
    const existingLening = LENINGEN.find(len => len.id === id);

    if (existingLening)
        throw new Error('Lening exists')

    if (!existingItem) {
        throw new Error('Item not found');
    }

    if (!existingUser) {
        throw new Error('User not found');
    }

    const maxId = Math.max(...LENINGEN.map((lening) => lening.id));

    const newLening = {
        id: maxId + 1,
        idItem,
        idUser,
        vanDate: vanDate.toISOString(),
        totDate: totDate.toISOString(),
    };
    LENINGEN.push(newLening);
    return newLening;
}

export const updateById = (id: number, {user, item, vanDate, totDate}: any) => {
    const lening = LENINGEN.find((lening) => lening.id === id);

    if (!lening)
        throw new Error('Lening not found');

    const index = LENINGEN.findIndex((i) => i.id === id);
    const updatedLening = {
        id: id,
        user: user,
        item: item,
        vanDate: vanDate,
        totDate: totDate,
    }

    LENINGEN[index] = updatedLening;

    return updatedLening;
};

export const deleteById = (id: number) => {
    const lening = LENINGEN.find((lening) => lening.id === id);

    if (!lening)
        throw new Error('Lening not found');

    const index = LENINGEN.findIndex((i) => i.id === id);
    LENINGEN.splice(index, 1);
}

export const getByUser = (id: number) => {
    return LENINGEN.filter((lening) => lening.user.id === id);
}

export const getByItem = (id: number) => {
    return LENINGEN.filter((lening) => lening.item.id === id);
}
