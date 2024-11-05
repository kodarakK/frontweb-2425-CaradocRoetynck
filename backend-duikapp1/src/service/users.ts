import {USERS} from '../data/mock_data';
import { seq } from '../data';

export const getAll = () => {
  return USERS;
};

export const getById = (id: number) => {
  return USERS.filter((user) => user.id === id)[0];
};

export const create = ({id, password, voornaam, achternaam, email, geboortedatum}: any) => {
  const existingUser= USERS.find((u) => u.id === id);

  if (existingUser)
    throw new Error('User exists');

  const maxId = Math.max(...USERS.map((i) => i.id));

  const newUser= {
    id: maxId + 1,
    voornaam,
    achternaam,
    email,
    password,
    geboortedatum,
  };
  USERS.push(newUser);
  return newUser;
};

export const updateById = (id: number, {voornaam, achternaam, email, password, geboortedatum}: any) => {
  const user = USERS.find((user) => user.id === id);

  if (!user)
    throw new Error('User not found');

  const index = USERS.findIndex((i) => i.id === id);
  const updatedUser = {
    id: id,
    voornaam,
    achternaam,
    email,
    password,
    geboortedatum,
  };

  USERS[index] = updatedUser;

  return updatedUser;
};

export const deleteById = (id: number) => {
  const user = USERS.find((user) => user.id === id);

  if (!user)
    throw new Error('User not found');
  USERS.splice(USERS.indexOf(user), 1);
};
