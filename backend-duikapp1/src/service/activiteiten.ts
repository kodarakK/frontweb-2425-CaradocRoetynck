import { ACTIVITEITEN } from '../data/mock_data';

export const getAll = () => {
  return ACTIVITEITEN;
};

export const getById = (id: number) => {
  return ACTIVITEITEN.filter((activiteit) => activiteit.id === id)[0];
};

export const create = ({id,naam,
      beschrijving,datum,plaats,aantalPlaatsen,isJeugd,}: any) => {
    const existingActiviteit = ACTIVITEITEN.find(act => act.id === id);

    if (existingActiviteit)
        throw new Error('Activiteit exists')

    const maxId = Math.max(...ACTIVITEITEN.map((act) => act.id));

    const newAct= {
      id: maxId + 1,
      naam,
      beschrijving,
      datum,
      plaats,
      aantalPlaatsen,
      isJeugd,
    };
    ACTIVITEITEN.push(newAct);
    return newAct;
}


export const updateById = (id: number, {naam,
  beschrijving,datum,plaats,aantalPlaatsen,isJeugd,}: any) => {
    const activiteit = ACTIVITEITEN.find((activiteit) => activiteit.id === id);

    if (!activiteit)
        throw new Error('Activiteit not found');

    const index = ACTIVITEITEN.findIndex((i) => i.id === id);
    const updatedAct = {
      id: id,
      naam,
      beschrijving,
      datum,
      plaats,
      aantalPlaatsen,
      isJeugd,
    }

    ACTIVITEITEN[index] = updatedAct;

    return updatedAct;
};



export const deleteById = (id: number) => {
  const activiteit = ACTIVITEITEN.find((activiteit) => activiteit.id === id);

  if (!activiteit)
    throw new Error('Activiteit not found');
  const index = ACTIVITEITEN.findIndex((i) => i.id === id);
  ACTIVITEITEN.splice(index, 1);
  return activiteit;
};
