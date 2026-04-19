import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCotizaciones, cambiarEstado, descargarPdf } from '../../api/cotizacionesApi';
import { formatFecha, formatMoneda, estadoColor } from '../../utils/helpers';

const ESTADOS = ['borrador', 'enviada', 'aprobada', 'rechazada', 'vencida'];

export default function Cotizaciones() {
    const [cotizaciones, setCotizaciones] = useState([]);
    const [loading, setLoading]           = useState(true);
    const [filtroEstado, setFiltroEstado] = useState('');
    const [descargando, setDescargando]   = useState(null);
    const navigate = useNavigate();

    useEffect(() => { cargar(); }, []);

    const cargar = async () => {
        setLoading(true);
        try {
            const res = await getCotizaciones();
            setCotizaciones(res.data);
        } finally {
            setLoading(false);
        }
    };

    const filtradas = filtroEstado
        ? cotizaciones.filter(c => c.estado === filtroEstado)
        : cotizaciones;

    const handleEstado = async (id, estado) => {
        if (!confirm(`¿Cambiar estado a "${estado}"?`)) return;
        await cambiarEstado(id, estado);
        cargar();
    };

    const handlePdf = async (id) => {
        setDescargando(id);
        try {
            const res = await descargarPdf(id);
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const a   = document.createElement('a');
            a.href    = url;
            a.download = `cotizacion-${id}.pdf`;
            a.click();
            window.URL.revokeObjectURL(url);
        } catch {
            alert('Error al descargar el PDF');
        } finally {
            setDescargando(null);
        }
    };

    const badgeEstado = (estado) => {
        const estilos = {
            borrador:  'bg-gray-100 text-gray-700',
            enviada:   'bg-blue-100 text-blue-700',
            aprobada:  'bg-green-100 text-green-700',
            rechazada: 'bg-red-100 text-red-700',
            vencida:   'bg-yellow-100 text-yellow-700',
        };
        return estilos[estado] || 'bg-gray-100 text-gray-700';
    };

    return (
        <div className="p-8">

            {/* Encabezado */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Cotizaciones</h2>
                    <p className="text-slate-500 text-sm mt-1">{cotizaciones.length} cotizaciones en total</p>
                </div>
                <button
                    onClick={() => navigate('/cotizaciones/nueva')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition">
                    + Nueva Cotización
                </button>
            </div>

            {/* Filtros por estado */}
            <div className="flex gap-2 mb-6 flex-wrap">
                <button
                    onClick={() => setFiltroEstado('')}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition
            ${filtroEstado === '' ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}>
                    Todas ({cotizaciones.length})
                </button>
                {ESTADOS.map(est => (
                    <button key={est}
                            onClick={() => setFiltroEstado(est)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition capitalize
              ${filtroEstado === est ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}>
                        {est} ({cotizaciones.filter(c => c.estado === est).length})
                    </button>
                ))}
            </div>

            {/* Tabla */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-slate-400">Cargando...</div>
                ) : filtradas.length === 0 ? (
                    <div className="p-12 text-center text-slate-400">No hay cotizaciones</div>
                ) : (
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            {['Número', 'Cliente', 'Fecha', 'Válida hasta', 'Total', 'Estado', 'Acciones'].map(h => (
                                <th key={h} className="text-left px-6 py-4 text-slate-600 font-medium">{h}</th>
                            ))}
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                        {filtradas.map(c => (
                            <tr key={c.id} className="hover:bg-slate-50 transition">
                                <td className="px-6 py-4 font-mono font-medium text-slate-800">
                                    {c.numero}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="font-medium text-slate-800">{c.cliente?.nombre}</div>
                                    <div className="text-xs text-slate-400">{c.cliente?.empresa}</div>
                                </td>
                                <td className="px-6 py-4 text-slate-600">{formatFecha(c.fechaEmision)}</td>
                                <td className="px-6 py-4 text-slate-600">{formatFecha(c.fechaValidez)}</td>
                                <td className="px-6 py-4 font-bold text-slate-800">{formatMoneda(c.total)}</td>
                                <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${badgeEstado(c.estado)}`}>
                      {c.estado}
                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-2 flex-wrap">
                                        {/* Descargar PDF */}
                                        <button
                                            onClick={() => handlePdf(c.id)}
                                            disabled={descargando === c.id}
                                            className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition disabled:opacity-50">
                                            {descargando === c.id ? '...' : '📄 PDF'}
                                        </button>

                                        {/* Cambiar estado */}
                                        {c.estado === 'borrador' && (
                                            <button onClick={() => handleEstado(c.id, 'enviada')}
                                                    className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition">
                                                Enviar
                                            </button>
                                        )}
                                        {c.estado === 'enviada' && (
                                            <>
                                                <button onClick={() => handleEstado(c.id, 'aprobada')}
                                                        className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition">
                                                    Aprobar
                                                </button>
                                                <button onClick={() => handleEstado(c.id, 'rechazada')}
                                                        className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition">
                                                    Rechazar
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}