import axiosRoot from 'axios';
import { JWT_TOKEN_KEY } from '../contexts/Auth.context';
// import got from 'got';

// const options = {
//   headers: {
//     'Authorization': `Bearer ${localStorage.getItem(JWT_TOKEN_KEY)}`,
//   },
//   responseType: 'json',
// };

const baseUrl = import.meta.env.VITE_API_URL;

export const axios = axiosRoot.create({
  baseURL: baseUrl,
});

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem(JWT_TOKEN_KEY);

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  return config;
});

export const getByUserID = async (url) => {
  const { data } = await axios.get(url, options);
  return data.items;
};

export const getAll = async (url) => {
  const { data } = await axios.get(url);
  return data.items;
};

export const deleteById = async (url, { arg: id }) => {
  await axios.delete(`${url}/${id}`);
};

export const getById = async (url) => {
  const { data } = await axios.get(url);
  return data;
};

export const save = async (url, { arg: { id, ...data } }) => {
  await axios({
    method: id ? 'PUT' : 'POST',
    url: `${url}/${id ?? ''}`,
    data,
  });
};

export const updateById = async (url, { arg: body }) => {
  const { id, ...data } = body;
  await axios.put(`${url}/${id}`, data);
};

export const post = async (url, { arg }) => {
  const { data } = await axios.post(url, arg);
  return data;
};
