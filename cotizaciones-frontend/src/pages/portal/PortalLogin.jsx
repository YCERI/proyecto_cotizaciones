import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginCliente } from '../../api/portalApi';
import { useClienteAuth } from '../../context/ClienteAuthContext';

export default function PortalLogin() {
    const [correo, setCorreo]     = useState('');
    const [password, setPassword] = useState('');
    const [error, setError]       = useState('');
    const [loading, setLoading]   = useState(false);
    const { loginCliente: guardarLogin } = useClienteAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await loginCliente({ correo, password });
            guardarLogin(res.data);
            navigate('/portal');
        } catch (err) {
            setError(err.response?.data?.error || 'Correo o contraseña incorrectos');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center p-4">
            <div className="w-full max-w-md">

                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                        <span className="text-blue-600 text-2xl font-bold">Y</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white">Portal Clientes</h1>
                    <p className="text-blue-200 mt-2">Solicita y gestiona tus cotizaciones</p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    <h2 className="text-xl font-bold text-slate-800 mb-6">Iniciar sesión</h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Correo electrónico
                            </label>
                            <input
                                type="email"
                                value={correo}
                                onChange={e => setCorreo(e.target.value)}
                                placeholder="tu@correo.com"
                                required
                                className="w-full px-4 py-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Contraseña
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                className="w-full px-4 py-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {error && (
                            <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-200">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition disabled:opacity-50 text-sm">
                            {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-slate-500 text-sm">
                            ¿No tienes cuenta?{' '}
                            <Link to="/portal/registro"
                                  className="text-blue-600 hover:text-blue-800 font-medium transition">
                                Regístrate gratis
                            </Link>
                        </p>
                    </div>

                    <div className="mt-4 text-center">
                        <Link to="/login"
                              className="text-slate-400 text-xs hover:text-slate-600 transition">
                            Acceso administrativo →
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}