import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCatalogo } from '../../api/portalApi';

export default function PortalCatalogo() {
    const [servicios, setServicios] = useState([]);
    const [loading, setLoading]     = useState(true);
    const [filtro, setFiltro]       = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        getCatalogo().then(r => setServicios(r.data)).finally(() => setLoading(false));
    }, []);

    const filtrados = servicios.filter(s =>
        s.nombre?.toLowerCase().includes(filtro.toLowerCase()) ||
        s.categoria?.toLowerCase().includes(filtro.toLowerCase())
    );

    const categoriaColor = (cat) => ({
        'Desarrollo Web':   'bg-blue-100 text-blue-700',
        'Desarrollo Móvil': 'bg-purple-100 text-purple-700',
        'Diseño UI/UX':     'bg-pink-100 text-pink-700',
        'E-Commerce':       'bg-green-100 text-green-700',
        'SEO':              'bg-yellow-100 text-yellow-700',
        'Mantenimiento':    'bg-orange-100 text-orange-700',
        'Consultoría':      'bg-teal-100 text-teal-700',
    })[cat] || 'bg-gray-100 text-gray-700';

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Catálogo de Servicios</h2>
                    <p className="text-slate-500 text-sm mt-1">Explora nuestros servicios y solicita una cotización</p>
                </div>
                <button onClick={() => navigate('/portal/nueva-cotizacion')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition">
                    ✏️ Solicitar cotización
                </button>
            </div>

            <input type="text" placeholder="Buscar servicio..."
                   value={filtro} onChange={e => setFiltro(e.target.value)}
                   className="w-full max-w-sm px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6"
            />

            {loading ? (
                <div className="text-center py-12 text-slate-400">Cargando servicios...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtrados.map(s => (
                        <div key={s.id} className="bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition">
                            <div className="flex items-start justify-between mb-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-xl">
                                    🛠️
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full font-medium ${categoriaColor(s.categoria)}`}>
                  {s.categoria || 'General'}
                </span>
                            </div>
                            <h3 className="font-bold text-slate-800 mb-1">{s.nombre}</h3>
                            <p className="text-slate-500 text-xs mb-4 line-clamp-2">
                                {s.descripcion || 'Contáctanos para más información'}
                            </p>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-slate-400">Desde</p>
                                    <p className="text-lg font-bold text-blue-600">
                                        ${parseFloat(s.precioBase || 0).toFixed(2)}
                                    </p>
                                </div>
                                <button
                                    onClick={() => navigate('/portal/nueva-cotizacion', { state: { servicioId: s.id } })}
                                    className="px-3 py-2 bg-blue-600 text-white text-xs rounded-xl hover:bg-blue-700 transition">
                                    Cotizar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}