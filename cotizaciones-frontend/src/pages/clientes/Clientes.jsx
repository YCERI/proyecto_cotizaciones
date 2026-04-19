import { useEffect, useState } from 'react';
import {
    getClientes, createCliente, updateCliente,
    deleteCliente, buscarClientes
} from '../../api/clientesApi';

const EMPTY = {
    nombre: '', empresa: '', correo: '', telefono: '', direccion: ''
};

export default function Clientes() {
    const [clientes, setClientes]   = useState([]);
    const [loading, setLoading]     = useState(true);
    const [busqueda, setBusqueda]   = useState('');
    const [modal, setModal]         = useState(false);
    const [editando, setEditando]   = useState(null);
    const [form, setForm]           = useState(EMPTY);
    const [error, setError]         = useState('');
    const [guardando, setGuardando] = useState(false);

    useEffect(() => { cargarClientes(); }, []);

    const cargarClientes = async () => {
        setLoading(true);
        try {
            const res = await getClientes();
            setClientes(res.data);
        } finally {
            setLoading(false);
        }
    };

    const handleBuscar = async (e) => {
        const valor = e.target.value;
        setBusqueda(valor);
        if (valor.trim() === '') {
            cargarClientes();
        } else {
            const res = await buscarClientes(valor);
            setClientes(res.data);
        }
    };

    const abrirCrear = () => {
        setEditando(null);
        setForm(EMPTY);
        setError('');
        setModal(true);
    };

    const abrirEditar = (cliente) => {
        setEditando(cliente.id);
        setForm({
            nombre:    cliente.nombre    || '',
            empresa:   cliente.empresa   || '',
            correo:    cliente.correo    || '',
            telefono:  cliente.telefono  || '',
            direccion: cliente.direccion || '',
        });
        setError('');
        setModal(true);
    };

    const handleGuardar = async () => {
        if (!form.nombre.trim()) { setError('El nombre es obligatorio'); return; }
        setGuardando(true);
        setError('');
        try {
            if (editando) {
                await updateCliente(editando, form);
            } else {
                await createCliente(form);
            }
            setModal(false);
            cargarClientes();
        } catch {
            setError('Error al guardar el cliente');
        } finally {
            setGuardando(false);
        }
    };

    const handleEliminar = async (id) => {
        if (!confirm('¿Desactivar este cliente?')) return;
        await deleteCliente(id);
        cargarClientes();
    };

    return (
        <div className="p-8">

            {/* Encabezado */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Clientes</h2>
                    <p className="text-slate-500 text-sm mt-1">{clientes.length} clientes activos</p>
                </div>
                <button onClick={abrirCrear}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition">
                    + Nuevo Cliente
                </button>
            </div>

            {/* Buscador */}
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Buscar por nombre..."
                    value={busqueda}
                    onChange={handleBuscar}
                    className="w-full max-w-sm px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* Tabla */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-slate-400">Cargando...</div>
                ) : clientes.length === 0 ? (
                    <div className="p-12 text-center text-slate-400">No hay clientes</div>
                ) : (
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            {['Nombre', 'Empresa', 'Correo', 'Teléfono', 'Acciones'].map(h => (
                                <th key={h} className="text-left px-6 py-4 text-slate-600 font-medium">{h}</th>
                            ))}
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                        {clientes.map(c => (
                            <tr key={c.id} className="hover:bg-slate-50 transition">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                                            {c.nombre?.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="font-medium text-slate-800">{c.nombre}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600">{c.empresa || '-'}</td>
                                <td className="px-6 py-4 text-slate-600">{c.correo  || '-'}</td>
                                <td className="px-6 py-4 text-slate-600">{c.telefono || '-'}</td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-2">
                                        <button onClick={() => abrirEditar(c)}
                                                className="px-3 py-1 text-xs bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition">
                                            Editar
                                        </button>
                                        <button onClick={() => handleEliminar(c.id)}
                                                className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition">
                                            Desactivar
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Modal */}
            {modal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
                        <h3 className="text-lg font-bold text-slate-800 mb-5">
                            {editando ? 'Editar Cliente' : 'Nuevo Cliente'}
                        </h3>

                        <div className="space-y-4">
                            {[
                                { label: 'Nombre *',   key: 'nombre',    type: 'text',  placeholder: 'Juan Pérez' },
                                { label: 'Empresa',    key: 'empresa',   type: 'text',  placeholder: 'TechCorp' },
                                { label: 'Correo',     key: 'correo',    type: 'email', placeholder: 'juan@techcorp.com' },
                                { label: 'Teléfono',   key: 'telefono',  type: 'text',  placeholder: '0991234567' },
                                { label: 'Dirección',  key: 'direccion', type: 'text',  placeholder: 'Av. Amazonas 123' },
                            ].map(({ label, key, type, placeholder }) => (
                                <div key={key}>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
                                    <input
                                        type={type}
                                        placeholder={placeholder}
                                        value={form[key]}
                                        onChange={e => setForm({ ...form, [key]: e.target.value })}
                                        className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            ))}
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