// src/services/ProductService.js
import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/productos';

export async function getProductos() {
  const resp = await axios.get(BASE_URL);
  return resp.data; // asumimos que el backend devuelve un array de productos
}

export async function createProducto(producto, token) {
  const resp = await axios.post(BASE_URL, producto, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return resp.data;
}

export async function updateProducto(id, producto, token) {
  const resp = await axios.put(`${BASE_URL}/${id}`, producto, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return resp.data;
}

export async function deleteProducto(id, token) {
  await axios.delete(`${BASE_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
