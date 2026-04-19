import api from './axios';

export const login = (correo, password) =>
    api.post('/auth/login', { correo, password });