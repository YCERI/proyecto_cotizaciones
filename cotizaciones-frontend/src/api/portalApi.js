import axios from 'axios';

const portalApi = axios.create({
    baseURL: 'http://localhost:8080/api/portal',
    headers: { 'Content-Type': 'application/json' }
});

// Interceptor — agrega token automáticamente
portalApi.interceptors.request.use(config => {
    const token = localStorage.getItem('clienteToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Interceptor — maneja errores
portalApi.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            localStorage.removeItem('clienteToken');
            localStorage.removeItem('clienteUser');
            window.location.href = '/portal/login';
        }
        return Promise.reject(error);
    }
);

export default portalApi;

export const registroCliente  = (data)  => portalApi.post('/registro', data);
export const loginCliente     = (data)  => portalApi.post('/login', data);
export const getCatalogo      = ()      => portalApi.get('/servicios');
export const getMisCotizaciones = ()    => portalApi.get('/mis-cotizaciones');
export const crearCotizacion  = (data)  => portalApi.post('/cotizacion', data);
export const getPerfil        = ()      => portalApi.get('/perfil');