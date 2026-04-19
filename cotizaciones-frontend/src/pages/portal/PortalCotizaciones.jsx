import { useEffect, useState } from 'react';
import { getMisCotizaciones } from '../../api/portalApi';
import { formatFecha, formatMoneda } from '../../utils/helpers';

export default function PortalCotizaciones() {
    const [cotizaciones, setCotizaciones] = useState([]);
    const [loading, setLoading]           = useState(true);

    useEffect(() => {
        getMisCotizaciones().then(r => setCotizaciones(r.data)).finally(() => setLoading(false));
    }, []);

    const badgeColor = (estado) => ({
        borrador:  'bg-gray-100 text-gray-700',
        enviada:   'bg-blue-100 text-blue-700',
        aprobada:  'bg-green-100 text-green-700',
        rechazada: 'bg-red-100 text-red-700',
        vencida:   'bg-yellow-100 text-yellow-700',
    })[estado] || 'bg-gray-100 text-gray-700';

    return (
        <div className="p-8">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Mis Cotizaciones</h2>
                <p className="text-slate-500 text-sm mt-1">{cotizaciones.length} cotizaciones en total</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-slate-400">Cargando...</div>
                ) : cotizaciones.length === 0 ? (
                    <div className="p-12 text-center text-slate-400">
                        <p className="text-4xl mb-4">📄</p>
                        <p className="font-medium text-slate-600 mb-2">No tienes cotizaciones aún</p>
                        <p className="text-sm">Solicita tu primera cotización desde el catálogo</p>
                    </div>
                ) : (
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            {['Número','Emisión','Válida hasta','Subtotal','Total','Estado'].map(h => (
                                <th key={h} className="text-left px-6 py-4 text-slate-600 font-medium">{h}</th>
                            ))}
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                        {cotizaciones.map(c => (
                            <tr key={c.id} className="hover:bg-slate-50 transition">
                                <td className="px-6 py-4 font-mono font-medium text-slate-800">{c.numero}</td>
                                <td className="px-6 py-4 text-slate-600">{formatFecha(c.fechaEmision)}</td>
                                <td className="px-6 py-4 text-slate-600">{formatFecha(c.fechaValidez)}</td>
                                <td className="px-6 py-4 text-slate-600">{formatMoneda(c.subtotal)}</td>
                                <td className="px-6 py-4 font-bold text-slate-800">{formatMoneda(c.total)}</td>
                                <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${badgeColor(c.estado)}`}>
                      {c.estado}
                    </span>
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