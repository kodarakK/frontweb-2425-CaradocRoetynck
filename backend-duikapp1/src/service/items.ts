import { ITEMS } from '../data/mock_data';
import { getLogger } from '../core/logging.js';
import { Item, User } from '../data/index.js';

export const getAll = async () => {
  return await Item.findAll();
};

export const getById = async (id: number) => {
  return await Item.findOne(
    {
      where: {
        id: id,
      },
    });
};

export const create = ({ id, type, maat, liter, druk, isNitrox, isJeugd, isOctopus }: any) => {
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

export const updateById = async (id: number, { type, maat, liter, druk, isNitrox, isJeugd, isOctopus }: any) => {
  try {
    const item = await Item.findOne({
      where: {
        id: id,
      },
    });

    if (!item) {
      throw new Error('Item not found');
    }

    const updatedItem = {
      id: id || item.dataValues.id,
      type: type || item.dataValues.type,
      maat: maat || item.dataValues.maat,
      liter: liter || item.dataValues.liter,
      druk: druk || item.dataValues.druk,
      isNitrox: isNitrox || item.dataValues.isNitrox,
      isJeugd: isJeugd || item.dataValues.isJeugd,
      isOctopus: isOctopus || item.dataValues.isOctopus,
    };

    await Item.update(updatedItem, {
      where: {
        id: id,
      },
    }).then((data) => console.log(data));

    return updatedItem;
  } catch (error) {
    getLogger().error(error);
    throw new Error('Item not found');
  }
};

export const deleteById = (id: number) => {
  const item = ITEMS.find((item) => item.id === id);

  if (!item)
    throw new Error('Item not found');

  const index = ITEMS.findIndex((i) => i.id === id);
  ITEMS.splice(index, 1);
};
