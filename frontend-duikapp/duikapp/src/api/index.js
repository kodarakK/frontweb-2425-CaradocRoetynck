import axios from "axios";

const baseUrl = import.meta.env.VITE_API_URL;

export const getAll = async (url) => {
  const { data } = await axios.get(`${baseUrl}/${url}`);
  return data.items;
};

export const deleteById = async (url, { arg: id }) => {
  await axios.delete(`${baseUrl}/${url}/${id}`);
};

export const getById = async (url) => {
  const { data } = await axios.get(`${baseUrl}/${url}`);
  return data;
};

export const save = async (url, { arg: { id, ...data } }) => {
  await axios({
    method: id ? "PUT" : "POST",
    url: `${baseUrl}/${url}/${id ?? ""}`,
    data,
  });
};

export const updateById = async (url, { arg: body }) => {
  const { id, ...data } = body;
  await axios.put(`${baseUrl}/${url}/${id}`, data);
};

// export const deleteAndUpdateInsch = async (url, {arg: body}) => {
//   await axios.delete(`${baseUrl}/${url}/${body}/${url}`);
// }