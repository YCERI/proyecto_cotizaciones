import { useEffect, useState } from 'react';
import {
    getServicios, createServicio,
    updateServicio, deleteServicio
} from '../../api/serviciosApi';

const EMPTY = {
    nombre: '', descripcion: '', precioBase: '', categoria: ''
};

const CATEGORIAS = [
    'Desarrollo Web', 'Desarrollo Móvil', 'Diseño UI/UX',
    'E-Commerce', 'SEO', 'Mantenimiento', 'Consultoría', 'Otro'
];

export default function Servicios() {
    const [servicios, setServicios]   = useState([]);
    const [loading, setLoading]       = useState(true);
    const [modal, setModal]           = useState(false);
    const [editando, setEditando]     = useState(null);
    const [form, setForm]             = useState(EMPTY);
    const [error, setError]           = useState('');
    const [guardando, setGuardando]   = useState(false);
    const [filtro, setFiltro]         = useState('');

    useEffect(() => { cargarServicios(); }, []);

    const cargarServicios = async () => {
        setLoading(true);
        try {
            const res = await getServicios();
            setServicios(res.data);
        } finally {
            setLoading(false);
        }
    };

    const serviciosFiltrados = servicios.filter(s =>
        s.nombre?.toLowerCase().includes(filtro.toLowerCase()) ||
        s.categoria?.toLowerCase().includes(filtro.toLowerCase())
    );

    const abrirCrear = () => {
        setEditando(null);
        setForm(EMPTY);
        setError('');
        setModal(true);
    };

    const abrirEditar = (servicio) => {
        setEditando(servicio.id);
        setForm({
            nombre:      servicio.nombre      || '',
            descripcion: servicio.descripcion || '',
            precioBase:  servicio.precioBase  || '',
            categoria:   servicio.categoria   || '',
        });
        setError('');
        setModal(true);
    };

    const handleGuardar = async () => {
        if (!form.nombre.trim())    { setError('El nombre es obligatorio');  return; }
        if (!form.precioBase)       { setError('El precio es obligatorio');  return; }
        if (!form.categoria.trim()) { setError('La categoría es obligatoria'); return; }

        setGuardando(true);
        setError('');
        try {
            const payload = { ...form, precioBase: parseFloat(form.precioBase) };
            if (editando) {
                await updateServicio(editando, payload);
            } else {
                await createServicio(payload);
            }
            setModal(false);
            cargarServicios();
        } catch {
            setError('Error al guardar el servicio');
        } finally {
            setGuardando(false);
        }
    };

    const handleEliminar = async (id) => {
        if (!confirm('¿Desactivar este servicio?')) return;
        await deleteServicio(id);
        cargarServicios();
    };

    const categoriaColor = (cat) => {
        const colores = {
            'Desarrollo Web':    'bg-blue-100 text-blue-700',
            'Desarrollo Móvil':  'bg-purple-100 text-purple-700',
            'Diseño UI/UX':      'bg-pink-100 text-pink-700',
            'E-Commerce':        'bg-green-100 text-green-700',
            'SEO':               'bg-yellow-100 text-yellow-700',
            'Mantenimiento':     'bg-orange-100 text-orange-700',
            'Consultoría':       'bg-teal-100 text-teal-700',
            'Otro':              'bg-gray-100 text-gray-700',
        };
        return colores[cat] || 'bg-gray-100 text-gray-700';
    };

    return (
        <div className="p-8">

            {/* Encabezado */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Servicios</h2>
                    <p className="text-slate-500 text-sm mt-1">{servicios.length} servicios activos</p>
                </div>
                <button onClick={abrirCrear}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition">
                    + Nuevo Servicio
                </button>
            </div>

            {/* Filtro */}
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Buscar por nombre o categoría..."
                    value={filtro}
                    onChange={e => setFiltro(e.target.value)}
                    className="w-full max-w-sm px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* Grid de cards */}
            {loading ? (
                <div className="text-center text-slate-400 py-12">Cargando...</div>
            ) : serviciosFiltrados.length === 0 ? (
                <div className="text-center text-slate-400 py-12">No hay servicios</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {serviciosFiltrados.map(s => (
                        <div key={s.id} className="bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition">
                            <div className="flex items-start justify-between mb-3">
                                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-xl">
                                    🛠️
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full font-medium ${categoriaColor(s.categoria)}`}>
                  {s.categoria || 'Sin categoría'}
                </span>
                            </div>

                            <h3 className="font-bold text-slate-800 mb-1">{s.nombre}</h3>
                            <p className="text-slate-500 text-xs mb-4 line-clamp-2">
                                {s.descripcion || 'Sin descripción'}
                            </p>

                            <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-blue-600">
                  ${parseFloat(s.precioBase || 0).toFixed(2)}
                </span>
                                <div className="flex gap-2">
                                    <button onClick={() => abrirEditar(s)}
                                            className="px-3 py-1 text-xs bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition">
                                        Editar
                                    </button>
                                    <button onClick={() => handleEliminar(s.id)}
                                            className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition">
                                        Desactivar
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {modal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
                        <h3 className="text-lg font-bold text-slate-800 mb-5">
                            {editando ? 'Editar Servicio' : 'Nuevo Servicio'}
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Nombre *</label>
                                <input
                                    type="text"
                                    placeholder="Desarrollo de landing page"
                                    value={form.nombre}
                                    onChange={e => setForm({ ...form, nombre: e.target.value })}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Descripción</label>
                                <textarea
                                    placeholder="Descripción del servicio..."
                                    value={form.descripcion}
                                    onChange={e => setForm({ ...form, descripcion: e.target.value })}
                                    rows={3}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Precio Base *</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2 text-slate-500 text-sm">$</span>
                                    <input
                                        type="number"
                                        placeholder="0.00"
                                        value={form.precioBase}
                                        onChange={e => setForm({ ...form, precioBase: e.target.value })}
                                        className="w-full pl-7 pr-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        min="0"
                                        step="0.01"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Categoría *</label>
                                <select
                                    value={form.categoria}
                                    onChange={e => setForm({ ...form, categoria: e.target.value })}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                                    <option value="">Seleccionar categoría...</option>
                                    {CATEGORIAS.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {error && (
                            <p className="text-red-600 text-sm mt-3 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
                        )}

                        <div className="flex gap-3 mt-6">
                            <button onClick={() => setModal(false)}
                                    className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-xl text-sm hover:bg-slate-50 transition">
                                Cancelar
                            </button>
                            <button onClick={handleGuardar} disabled={guardando}
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50">
                                {guardando ? 'Guardando...' : editando ? 'Actualizar' : 'Crear'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}