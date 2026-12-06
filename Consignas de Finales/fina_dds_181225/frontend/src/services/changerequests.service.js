// Importamos la instancia de axios que configuraste
import http from "./axios.config";

// Definimos el endpoint relativo (se suma a la baseURL http://localhost:3001/api)
const endpoint = "/changerequests";

const getAll = async (filtros = {}) => {
  // ERROR COMÚN: No uses http.getAll, usa http.get
  // Axios convierte automáticamente el objeto filtros a ?implementado=true...
  const response = await http.get(endpoint, { params: filtros });
  return response.data;
};

const getById = async (id) => {
  const response = await http.get(`${endpoint}/${id}`);
  return response.data;
};

const update = async (id, data) => {
  const response = await http.put(`${endpoint}/${id}`, data);
  return response.data;
};

export default {
  getAll,
  getById,
  update
};