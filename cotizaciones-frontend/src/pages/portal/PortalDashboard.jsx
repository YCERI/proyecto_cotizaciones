import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMisCotizaciones } from '../../api/portalApi';
import { useClienteAuth } from '../../context/ClienteAuthContext';
import { formatMoneda, formatFecha } from '../../utils/helpers';

export default function PortalDashboard() {
  const { cliente }           = useClienteAuth();
  const [cotizaciones, setCotizaciones] = useState([]);
  const navigate              = useNavigate();

  useEffect(() => {
    getMisCotizaciones().then(r => setCotizaciones(r.data)).catch(() => {});
  }, []);

  const stats = {
    total:     cotizaciones.length,
    aprobadas: cotizaciones.filter(c => c.estado === 'aprobada').length,
    pendientes: cotizaciones.filter(c => ['borrador','enviada'].includes(c.estado)).length,
    monto:     cotizaciones.reduce((acc, c) => acc + (c.total || 0), 0)
  };

  const badgeColor = (estado) => ({
    borrador:  'bg-gray-100 text-gray-700',
    enviada:   'bg-blue-100 text-blue-700',
    aprobada:  'bg-green-100 text-green-700',
    rechazada: 'bg-red-100 text-red-700',
    vencida:   'bg-yellow-100 text-yellow-700',
  })[estado] || 'bg-gray-100 text-gray-700';

  return (
    <div className="p-8">
      {/* Bienvenida */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">
          Bienvenido, {cliente?.nombre} 👋
        </h2>
        <p className="text-slate-500 mt-1">Gestiona tus cotizaciones desde aquí</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total cotizaciones', value: stats.total,                    icon: '📄', color: 'bg-blue-500' },
          { label: 'Aprobadas',          value: stats.aprobadas,                icon: '✅', color: 'bg-green-500' },
          { label: 'En proceso',         value: stats.pendientes,               icon: '⏳', color: 'bg-amber-500' },
          { label: 'Monto total',        value: formatMoneda(stats.monto),      icon: '💰', color: 'bg-purple-500' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4">
            <div className={`${s.color} w-11 h-11 rounded-xl flex items-center justify-center text-lg`}>
              {s.icon}
            </div>
            <div>
              <p className="text-slate-500 text-xs">{s.label}</p>
              <p className="text-xl font-bold text-slate-800">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Últimas cotizaciones */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800">Últimas cotizaciones</h3>
          <button onClick={() => navigate('/portal/cotizaciones')}
            className="text-blue-600 text-sm hover:underline">
            Ver todas →
          </button>
        </div>

        {cotizaciones.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-slate-400 mb-4">Aún no tienes cotizaciones</p>
            <button onClick={() => navigate('/portal/nueva-cotizacion')}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-700 transition">
              Solicitar primera cotización
            </button>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {['Número','Fecha','Total','Estado'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-slate-600 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {cotizaciones.slice(0,5).map(c => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-slate-700">{c.numero}</td>
                  <td className="px-4 py-3 text-slate-600">{formatFecha(c.fechaEmision)}</td>
                  <td className="px-4 py-3 font-bold text-slate-800">{formatMoneda(c.total)}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${badgeColor(c.estado)}`}>
                      {c.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Acciones rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button onClick={() => navigate('/portal/nueva-cotizacion')}
          className="bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-2xl text-left transition">
          <div className="text-2xl mb-2">✏️</div>
          <h3 className="font-bold text-lg">Nueva Cotización</h3>
          <p className="text-blue-200 text-sm mt-1">Solicita una cotización personalizada</p>
        </button>
        <button onClick={() => navigate('/portal/catalogo')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white p-6 rounded-2xl text-left transition">
          <div className="text-2xl mb-2">🛒</div>
          <h3 className="font-bold text-lg">Ver Catálogo</h3>
          <p className="text-indigo-200 text-sm mt-1">Explora nuestros servicios y precios</p>
        </button>
      </div>
    </div>
  );
}