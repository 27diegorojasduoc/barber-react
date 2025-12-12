// src/services/AuthService.js
import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/auth';

// LOGIN: /api/auth/login
export async function login(correo, contrasena) {
  try {
    const response = await axios.post(`${BASE_URL}/login`, { correo, contrasena });

    // El backend devuelve: { token, rol, correo }
    const { token, rol, correo: email } = response.data;

    return { token, rol, correo: email };
  } catch (error) {
    console.error('Login falló:', error.response?.data || error.message);
    throw error;
  }
}

// REGISTER: /api/auth/register
export async function register(correo, contrasena) {
  try {
    const response = await axios.post(`${BASE_URL}/register`, { correo, contrasena });
    // Backend devuelve algo como: { "message": "Usuario registrado correctamente" }
    return response.data;
  } catch (error) {
    console.error('Registro falló:', error.response?.data || error.message);
    throw error;
  }
}
