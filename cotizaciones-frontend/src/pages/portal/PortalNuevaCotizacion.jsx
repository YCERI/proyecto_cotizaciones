import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getCatalogo, crearCotizacion } from '../../api/portalApi';

const EMPTY = { servicioId: '', descripcion: '', cantidad: 1, precioUnitario: 0 };

export default function PortalNuevaCotizacion() {
    const navigate          = useNavigate();
    const location          = useLocation();
    const [servicios, setServicios] = useState([]);
    const [guardando, setGuardando] = useState(false);
    const [error, setError]         = useState('');
    const [exito, setExito]         = useState(false);

    const [form, setForm] = useState({
        notas: '', fechaValidez: ''
    });

    const [detalles, setDetalles] = useState([{ ...EMPTY }]);

    useEffect(() => {
        getCatalogo().then(r => {
            setServicios(r.data);
            // Si viene del catálogo con servicio preseleccionado
            if (location.state?.servicioId) {
                const srv = r.data.find(s => s.id === location.state.servicioId);
                if (srv) {
                    setDetalles([{
                        servicioId:     srv.id,
                        descripcion:    srv.nombre,
                        cantidad:       1,
                        precioUnitario: srv.precioBase
                    }]);
                }
            }
        });
    }, []);

    const handleDetalle = (i, campo, valor) => {
        const nuevos = [...detalles];
        nuevos[i][campo] = valor;
        if (campo === 'servicioId') {
            const srv = servicios.find(s => s.id === parseInt(valor));
            if (srv) {
                nuevos[i].descripcion    = srv.nombre;
                nuevos[i].precioUnitario = srv.precioBase;
            }
        }
        setDetalles(nuevos);
    };

    const subtotalLinea = (d) => (parseFloat(d.cantidad) || 0) * (parseFloat(d.precioUnitario) || 0);
    const subtotal      = () => detalles.reduce((a, d) => a + subtotalLinea(d), 0);
    const total         = () => subtotal() * 1.15;

    const handleGuardar = async () => {
        if (detalles.some(d => !d.descripcion)) {
            setError('Completa la descripción de todos los servicios');
            return;
        }
        setGuardando(true);
        setError('');
        try {
            await crearCotizacion({
                notas:        form.notas,
                fechaValidez: form.fechaValidez || null,
                detalles: detalles.map(d => ({
                    servicioId:     d.servicioId ? parseInt(d.servicioId) : null,
                    descripcion:    d.descripcion,
                    cantidad:       parseInt(d.cantidad) || 1,
                    precioUnitario: parseFloat(d.precioUnitario) || 0
                }))
            });
            setExito(true);
            setTimeout(() => navigate('/portal/cotizaciones'), 2000);
        } catch {
            setError('Error al crear la cotización. Intenta de nuevo.');
        } finally {
            setGuardando(false);
        }
    };

    if (exito) {
        return (
            <div className="p-8 flex items-center justify-center min-h-96">
                <div className="text-center">
                    <div className="text-6xl mb-4">🎉</div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">¡Cotización enviada!</h3>
                    <p className="text-slate-500">Te redirigiremos a tus cotizaciones...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={() => navigate('/portal')}
                        className="text-slate-500 hover:text-slate-800 transition">
                    ← Volver
                </button>
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Nueva Cotización</h2>
                    <p className="text-slate-500 text-sm">Selecciona los servicios que necesitas</p>
                </div>
            </div>

            <div className="space-y-6">

                {/* Servicios */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-slate-800">Servicios solicitados</h3>
                        <button onClick={() => setDetalles([...detalles, { ...EMPTY }])}
                                className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                            + Agregar servicio
                        </button>
                    </div>

                    <div className="space-y-3">
                        {detalles.map((d, i) => (
                            <div key={i} className="p-4 bg-slate-50 rounded-xl space-y-3">
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs text-slate-500 mb-1">Servicio del catálogo</label>
                                        <select value={d.servicioId}
                                                onChange={e => handleDetalle(i, 'servicioId', e.target.value)}
                                                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                                            <option value="">Personalizado</option>
                                            {servicios.map(s => (
                                                <option key={s.id} value={s.id}>{s.nombre}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs text-slate-500 mb-1">Descripción *</label>
                                        <input type="text" value={d.descripcion}
                                               onChange={e => handleDetalle(i, 'descripcion', e.target.value)}
                                               placeholder="Describe lo que necesitas"
                                               className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 gap-3 items-center">
                                    <div>
                                        <label className="block text-xs text-slate-500 mb-1">Cantidad</label>
                                        <input type="number" min="1" value={d.cantidad}
                                               onChange={e => handleDetalle(i, 'cantidad', e.target.value)}
                                               className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-slate-500 mb-1">Precio unitario</label>
                                        <input type="number" min="0" step="0.01" value={d.precioUnitario}
                                               onChange={e => handleDetalle(i, 'precioUnitario', e.target.value)}
                                               className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div className="flex items-end justify-between">
                                        <div>
                                            <p className="text-xs text-slate-500 mb-1">Subtotal</p>
                                            <p className="font-bold text-slate-800">${subtotalLinea(d).toFixed(2)}</p>
                                        </div>
                                        {detalles.length > 1 && (
                                            <button onClick={() => setDetalles(detalles.filter((_, idx) => idx !== i))}
                                                    className="text-red-400 hover:text-red-600 text-xl pb-1">✕</button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Totales */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                    <div className="flex justify-end">
                        <div className="w-56 space-y-2">
                            <div className="flex justify-between text-sm text-slate-600">
                                <span>Subtotal</span>
                                <span>${subtotal().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-slate-600">
                                <span>IVA (15%)</span>
                                <span>${(subtotal() * 0.15).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between font-bold text-slate-800 border-t pt-2">
                                <span>Total estimado</span>
                                <span>${total().toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Notas */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Fecha límite deseada</label>
                            <input type="date" value={form.fechaValidez}
                                   onChange={e => setForm({ ...form, fechaValidez: e.target.value })}
                                   className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Notas adicionales</label>
                            <textarea value={form.notas}
                                      onChange={e => setForm({ ...form, notas: e.target.value })}
                                      rows={2} placeholder="Requisitos especiales, plazos, etc."
                                      className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                            />
                        </div>
                    </div>
                </div>

                {error && (
                    <p className="text-red-600 text-sm bg-red-50 px-4 py-3 rounded-xl border border-red-200">{error}</p>
                )}

                <div className="flex gap-3 justify-end">
                    <button onClick={() => navigate('/portal')}
                            className="px-6 py-3 border border-slate-300 text-slate-700 rounded-xl text-sm hover:bg-slate-50 transition">
                        Cancelar
                    </button>
                    <button onClick={handleGuardar} disabled={guardando}
                            className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50">
                        {guardando ? 'Enviando...' : 'Enviar solicitud'}
                    </button>
                </div>
            </div>
        </div>
    );
}