import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ClienteAuthProvider, useClienteAuth } from './context/ClienteAuthContext';

// Admin
import Login from './pages/auth/Login';
import Dashboard from './pages/Dashboard';
import Clientes from './pages/clientes/Clientes';
import Servicios from './pages/servicios/Servicios';
import Cotizaciones from './pages/cotizaciones/Cotizaciones';
import NuevaCotizacion from './pages/cotizaciones/NuevaCotizacion';
import Layout from './components/Layout';

// Portal Cliente
import PortalLogin from './pages/portal/PortalLogin';
import PortalRegistro from './pages/portal/PortalRegistro';
import PortalLayout from './pages/portal/PortalLayout';
import PortalDashboard from './pages/portal/PortalDashboard';
import PortalCatalogo from './pages/portal/PortalCatalogo';
import PortalCotizaciones from './pages/portal/PortalCotizaciones';
import PortalNuevaCotizacion from './pages/portal/PortalNuevaCotizacion';

function PrivateRoute({ children }) {
    const { token } = useAuth();
    return token ? children : <Navigate to="/login" />;
}

function PortalRoute({ children }) {
    const { token } = useClienteAuth();
    return token ? children : <Navigate to="/portal/login" />;
}

function AppRoutes() {
    return (
        <Routes>
            {/* Admin */}
            <Route path="/login" element={<Login />} />
            <Route path="/" element={
                <PrivateRoute><Layout /></PrivateRoute>
            }>
                <Route index element={<Dashboard />} />
                <Route path="clientes" element={<Clientes />} />
                <Route path="servicios" element={<Servicios />} />
                <Route path="cotizaciones" element={<Cotizaciones />} />
                <Route path="cotizaciones/nueva" element={<NuevaCotizacion />} />
            </Route>

            {/* Portal Cliente — público */}
            <Route path="/portal/login"    element={<PortalLogin />} />
            <Route path="/portal/registro" element={<PortalRegistro />} />

            {/* Portal Cliente — protegido */}
            <Route path="/portal" element={
                <PortalRoute><PortalLayout /></PortalRoute>
            }>
                <Route index element={<PortalDashboard />} />
                <Route path="catalogo" element={<PortalCatalogo />} />
                <Route path="cotizaciones" element={<PortalCotizaciones />} />
                <Route path="nueva-cotizacion" element={<PortalNuevaCotizacion />} />
            </Route>
        </Routes>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <ClienteAuthProvider>
                <BrowserRouter>
                    <AppRoutes />
                </BrowserRouter>
            </ClienteAuthProvider>
        </AuthProvider>
    );
}