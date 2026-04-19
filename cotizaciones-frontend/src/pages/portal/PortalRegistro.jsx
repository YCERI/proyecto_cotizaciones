import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registroCliente } from '../../api/portalApi';
import { useClienteAuth } from '../../context/ClienteAuthContext';

export default function PortalRegistro() {
    const [form, setForm]       = useState({
        nombre: '', empresa: '', correo: '',
        telefono: '', direccion: '', password: '', confirmar: ''
    });
    const [error, setError]     = useState('');
    const [loading, setLoading] = useState(false);
    const { loginCliente }      = useClienteAuth();
    const navigate              = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.nombre.trim())  { setError('El nombre es obligatorio'); return; }
        if (!form.correo.trim())  { setError('El correo es obligatorio'); return; }
        if (!form.password)       { setError('La contraseña es obligatoria'); return; }
        if (form.password.length < 6) { setError('La contraseña debe tener al menos 6 caracteres'); return; }
        if (form.password !== form.confirmar) { setError('Las contraseñas no coinciden'); return; }

        setLoading(true);
        try {
            const res = await registroCliente({
                nombre:    form.nombre,
                empresa:   form.empresa,
                correo:    form.correo,
                telefono:  form.telefono,
                direccion: form.direccion,
                password:  form.password
            });
            loginCliente(res.data);
            navigate('/portal');
        } catch (err) {
            setError(err.response?.data?.error || 'Error al crear la cuenta');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center p-4">
            <div className="w-full max-w-lg">

                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                        <span className="text-blue-600 text-2xl font-bold">Y</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white">Crear cuenta</h1>
                    <p className="text-blue-200 mt-2">Solicita cotizaciones de forma rápida y fácil</p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    <h2 className="text-xl font-bold text-slate-800 mb-6">Datos de registro</h2>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* Fila 1 */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Nombre *</label>
                                <input name="nombre" type="text"
                                       value={form.nombre} onChange={handleChange}
                                       placeholder="Juan Pérez" required
                                       className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Empresa</label>
                                <input name="empresa" type="text"
                                       value={form.empresa} onChange={handleChange}
                                       placeholder="Mi Empresa S.A."
                                       className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        {/* Correo */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Correo electrónico *</label>
                            <input name="correo" type="email"
                                   value={form.correo} onChange={handleChange}
                                   placeholder="juan@empresa.com" required
                                   className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Fila 2 */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Teléfono</label>
                                <input name="telefono" type="text"
                                       value={form.telefono} onChange={handleChange}
                                       placeholder="0991234567"
                                       className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Dirección</label>
                                <input name="direccion" type="text"
                                       value={form.direccion} onChange={handleChange}
                                       placeholder="Av. Principal 123"
                                       className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        {/* Contraseñas */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Contraseña *</label>
                                <input name="password" type="password"
                                       value={form.password} onChange={handleChange}
                                       placeholder="Mínimo 6 caracteres" required
                                       className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Confirmar *</label>
                                <input name="confirmar" type="password"
                                       value={form.confirmar} onChange={handleChange}
                                       placeholder="Repite la contraseña" required
                                       className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-200">
                                {error}
                            </div>
                        )}

                        <button type="submit" disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition disabled:opacity-50 text-sm mt-2">
                            {loading ? 'Creando cuenta...' : 'Crear cuenta gratis'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-slate-500 text-sm">
                            ¿Ya tienes cuenta?{' '}
                            <Link to="/portal/login"
                                  className="text-blue-600 hover:text-blue-800 font-medium transition">
                                Inicia sesión
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}