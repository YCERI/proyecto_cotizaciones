import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useClienteAuth } from '../../context/ClienteAuthContext';

export default function PortalLayout() {
    const { cliente, logoutCliente } = useClienteAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutCliente();
        navigate('/portal/login');
    };

    return (
        <div className="flex h-screen bg-gray-100">

            {/* Sidebar */}
            <aside className="w-64 bg-gradient-to-b from-blue-700 to-indigo-800 text-white flex flex-col">
                <div className="p-6 border-b border-blue-600">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                            <span className="text-blue-600 font-bold text-lg">Y</span>
                        </div>
                        <div>
                            <h1 className="text-lg font-bold">YCORP</h1>
                            <p className="text-blue-200 text-xs">Portal de Clientes</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <NavLink to="/portal" end className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition
            ${isActive ? 'bg-white text-blue-700 font-medium' : 'text-blue-100 hover:bg-blue-600'}`}>
                        🏠 Mi Panel
                    </NavLink>
                    <NavLink to="/portal/catalogo" className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition
            ${isActive ? 'bg-white text-blue-700 font-medium' : 'text-blue-100 hover:bg-blue-600'}`}>
                        🛒 Catálogo de Servicios
                    </NavLink>
                    <NavLink to="/portal/cotizaciones" className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition
            ${isActive ? 'bg-white text-blue-700 font-medium' : 'text-blue-100 hover:bg-blue-600'}`}>
                        📄 Mis Cotizaciones
                    </NavLink>
                    <NavLink to="/portal/nueva-cotizacion" className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition
            ${isActive ? 'bg-white text-blue-700 font-medium' : 'text-blue-100 hover:bg-blue-600'}`}>
                        ✏️ Nueva Cotización
                    </NavLink>
                </nav>

                {/* Usuario */}
                <div className="p-4 border-t border-blue-600">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-blue-600 font-bold text-sm">
                            {cliente?.nombre?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p className="text-white text-sm font-medium">{cliente?.nombre}</p>
                            <p className="text-blue-200 text-xs">Cliente</p>
                        </div>
                    </div>
                    <button onClick={handleLogout}
                            className="w-full text-left px-4 py-2 text-sm text-blue-100 hover:bg-blue-600 rounded-xl transition">
                        🚪 Cerrar sesión
                    </button>
                </div>
            </aside>

            {/* Contenido */}
            <main className="flex-1 overflow-auto">
                <Outlet />
            </main>
        </div>
    );
}