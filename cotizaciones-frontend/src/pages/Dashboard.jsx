import { useEffect, useState } from 'react';
import { getClientes } from '../api/clientesApi';
import { getServicios } from '../api/serviciosApi';
import { getCotizaciones } from '../api/cotizacionesApi';
import { useAuth } from '../context/AuthContext';
import { formatMoneda } from '../utils/helpers';

export default function Dashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        clientes: 0, servicios: 0, cotizaciones: 0, totalFacturado: 0
    });

    useEffect(() => {
        Promise.all([getClientes(), getServicios(), getCotizaciones()])
            .then(([c, s, cot]) => {
                const total = cot.data.reduce((acc, curr) => acc + (curr.total || 0), 0);
                setStats({
                    clientes:       c.data.length,
                    servicios:      s.data.length,
                    cotizaciones:   cot.data.length,
                    totalFacturado: total
                });
            });
    }, []);

    const cards = [
        { label: 'Clientes',       value: stats.clientes,                  icon: '👥', color: 'bg-blue-500' },
        { label: 'Servicios',      value: stats.servicios,                 icon: '🛠️', color: 'bg-purple-500' },
        { label: 'Cotizaciones',   value: stats.cotizaciones,              icon: '📄', color: 'bg-green-500' },
        { label: 'Total Facturado',value: formatMoneda(stats.totalFacturado), icon: '💰', color: 'bg-amber-500' },
    ];

    return (
        <div className="p-8">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800">
                    Bienvenido, {user?.nombre} 👋
                </h2>
                <p className="text-slate-500 mt-1">Resumen del sistema de cotizaciones</p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, i) => (
                    <div key={i} className="bg-white rounded-2xl shadow-sm p-6 flex items-center gap-4">
                        <div className={`${card.color} w-12 h-12 rounded-xl flex items-center justify-center text-xl`}>
                            {card.icon}
                        </div>
                        <div>
                            <p className="text-slate-500 text-sm">{card.label}</p>
                            <p className="text-2xl font-bold text-slate-800">{card.value}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}