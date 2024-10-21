import { INSCHRIJVINGEN } from '../data/mock_data';

export const getAll = () => {
    return INSCHRIJVINGEN;
};

export const getById = (id: number) => {
    return INSCHRIJVINGEN.filter((inschrijving) => inschrijving.id === id)[0];
};

export const create = ({id, idActiviteit, idUser, inschrijvingsDatum}: any) => {
    const existingInschrijving = INSCHRIJVINGEN.find(ins => ins.id === id);

    if (existingInschrijving)
        throw new Error('Inschrijving exists')

    const maxId = Math.max(...INSCHRIJVINGEN.map((ins) => ins.id));

    const newIns = {
        id: maxId + 1,
        idActiviteit,
        idUser,
        inschrijvingsDatum,
    };
    INSCHRIJVINGEN.push(newIns);
    return newIns;
};


export const updateById = (id: number, {activiteit, user, inschrijvingsDatum}: any) => {
    const inschrijving = INSCHRIJVINGEN.find((inschrijving) => inschrijving.id === id);

    if (!inschrijving)
        throw new Error('Inschrijving not found');

    const index = INSCHRIJVINGEN.findIndex((i) => i.id === id);
    const updatedIns = {
        id: id,
        activiteit: activiteit,
        user: user,
        inschrijvingsDatum: inschrijvingsDatum,
    }

    INSCHRIJVINGEN[index] = updatedIns;

    return updatedIns;
};

export const deleteById = (id: number) => {
    const inschrijving = INSCHRIJVINGEN.find((inschrijving) => inschrijving.id === id);

    if (!inschrijving)
        throw new Error('Inschrijving not found');
    INSCHRIJVINGEN.splice(INSCHRIJVINGEN.indexOf(inschrijving), 1);
};
