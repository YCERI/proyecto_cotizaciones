import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
    const { user, logoutUser } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-gray-100">

            {/* Sidebar */}
            <aside className="w-64 bg-slate-800 text-white flex flex-col">
                <div className="p-6 border-b border-slate-700">
                    <h1 className="text-xl font-bold text-white">YCORP</h1>
                    <p className="text-slate-400 text-sm">Sistema de Cotizaciones</p>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <NavLink to="/" end className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition
            ${isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
                        🏠 Dashboard
                    </NavLink>
                    <NavLink to="/clientes" className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition
            ${isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
                        👥 Clientes
                    </NavLink>
                    <NavLink to="/servicios" className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition
            ${isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
                        🛠️ Servicios
                    </NavLink>
                    <NavLink to="/cotizaciones" className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition
            ${isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
                        📄 Cotizaciones
                    </NavLink>
                </nav>

                {/* Usuario */}
                <div className="p-4 border-t border-slate-700">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                            {user?.nombre?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p className="text-white text-sm font-medium">{user?.nombre}</p>
                            <p className="text-slate-400 text-xs capitalize">{user?.rol}</p>
                        </div>
                    </div>
                    <button onClick={handleLogout}
                            className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 rounded-lg transition">
                        🚪 Cerrar sesión
                    </button>
                </div>
            </aside>

            {/* Contenido principal */}
            <main className="flex-1 overflow-auto">
                <Outlet />
            </main>
        </div>
    );
}