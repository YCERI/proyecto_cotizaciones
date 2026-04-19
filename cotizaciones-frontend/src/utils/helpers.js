export const formatFecha = (fecha) => {
    if (!fecha) return '-';
    return new Date(fecha).toLocaleDateString('es-EC', {
        day: '2-digit', month: '2-digit', year: 'numeric'
    });
};

export const formatMoneda = (valor) => {
    if (!valor) return '$0.00';
    return new Intl.NumberFormat('es-EC', {
        style: 'currency', currency: 'USD'
    }).format(valor);
};

export const estadoColor = (estado) => {
    const colores = {
        borrador:  'bg-gray-100 text-gray-700',
        enviada:   'bg-blue-100 text-blue-700',
        aprobada:  'bg-green-100 text-green-700',
        rechazada: 'bg-red-100 text-red-700',
        vencida:   'bg-yellow-100 text-yellow-700',
    };
    return colores[estado] || 'bg-gray-100 text-gray-700';
};