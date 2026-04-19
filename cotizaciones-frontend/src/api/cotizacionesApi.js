import api from './axios';

export const getCotizaciones  = ()          => api.get('/cotizaciones');
export const getCotizacion    = (id)        => api.get(`/cotizaciones/${id}`);
export const createCotizacion = (data)      => api.post('/cotizaciones', data);
export const cambiarEstado    = (id, estado)=> api.patch(`/cotizaciones/${id}/estado?estado=${estado}`);
export const descargarPdf     = (id)        => api.get(`/cotizaciones/${id}/pdf`, { responseType: 'blob' });