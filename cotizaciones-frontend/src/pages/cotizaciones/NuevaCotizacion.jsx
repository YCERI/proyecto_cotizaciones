import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getClientes } from '../../api/clientesApi';
import { getServicios } from '../../api/serviciosApi';
import { createCotizacion } from '../../api/cotizacionesApi';
import { useAuth } from '../../context/AuthContext';

const EMPTY_DETALLE = { servicioId: '', descripcion: '', cantidad: 1, precioUnitario: 0 };

export default function NuevaCotizacion() {
    const navigate      = useNavigate();
    const { user }      = useAuth();
    const [clientes, setClientes]   = useState([]);
    const [servicios, setServicios] = useState([]);
    const [guardando, setGuardando] = useState(false);
    const [error, setError]         = useState('');

    const [form, setForm] = useState({
        clienteId:    '',
        fechaValidez: '',
        descuento:    0,
        impuesto:     15,
        notas:        '',
    });

    const [detalles, setDetalles] = useState([{ ...EMPTY_DETALLE }]);

    useEffect(() => {
        getClientes().then(r  => setClientes(r.data));
        getServicios().then(r => setServicios(r.data));
    }, []);

    const handleDetalleChange = (i, campo, valor) => {
        const nuevos = [...detalles];
        nuevos[i][campo] = valor;

        // Si cambia el servicio, autocompleta precio
        if (campo === 'servicioId') {
            const srv = servicios.find(s => s.id === parseInt(valor));
            if (srv) {
                nuevos[i].precioUnitario = srv.precioBase;
                nuevos[i].descripcion    = srv.nombre;
            }
        }
        setDetalles(nuevos);
    };

    const agregarDetalle = () => setDetalles([...detalles, { ...EMPTY_DETALLE }]);

    const quitarDetalle = (i) => {
        if (detalles.length === 1) return;
        setDetalles(detalles.filter((_, idx) => idx !== i));
    };

    const calcularSubtotalLinea = (d) =>
        (parseFloat(d.cantidad) || 0) * (parseFloat(d.precioUnitario) || 0);

    const calcularSubtotal = () =>
        detalles.reduce((acc, d) => acc + calcularSubtotalLinea(d), 0);

    const calcularTotal = () => {
        const sub  = calcularSubtotal();
        const desc = sub * (parseFloat(form.descuento) || 0) / 100;
        const imp  = (sub - desc) * (parseFloat(form.impuesto) || 0) / 100;
        return sub - desc + imp;
    };

    const handleGuardar = async () => {
        if (!form.clienteId) { setError('Selecciona un cliente'); return; }
        if (detalles.some(d => !d.descripcion)) { setError('Completa la descripción de todos los detalles'); return; }

        setGuardando(true);
        setError('');
        try {
            const payload = {
                cliente:      { id: parseInt(form.clienteId) },
                usuario:      { id: 1 }, // temporal — después lo tomamos del JWT
                fechaValidez: form.fechaValidez || null,
                descuento:    parseFloat(form.descuento) || 0,
                impuesto:     parseFloat(form.impuesto)  || 0,
                notas:        form.notas,
                detalles: detalles.map(d => ({
                    servicio:       d.servicioId ? { id: parseInt(d.servicioId) } : null,
                    descripcion:    d.descripcion,
                    cantidad:       parseInt(d.cantidad)         || 1,
                    precioUnitario: parseFloat(d.precioUnitario) || 0,
                    subtotal:       calcularSubtotalLinea(d)
                }))
            };

            await createCotizacion(payload);
            navigate('/cotizaciones');
        } catch {
            setError('Error al crear la cotización');
        } finally {
            setGuardando(false);
        }
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={() => navigate('/cotizaciones')}
                        className="text-slate-500 hover:text-slate-800 transition">
                    ← Volver
                </button>
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Nueva Cotización</h2>
                    <p className="text-slate-500 text-sm">Completa los datos para generar la cotización</p>
                </div>
            </div>

            <div className="space-y-6">

                {/* Datos generales */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                    <h3 className="font-bold text-slate-800 mb-4">Datos Generales</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Cliente *</label>
                            <select
                                value={form.clienteId}
                                onChange={e => setForm({ ...form, clienteId: e.target.value })}
                                className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                                <option value="">Seleccionar cliente...</option>
                                {clientes.map(c => (
                                    <option key={c.id} value={c.id}>{c.nombre} — {c.empresa}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Válida hasta</label>
                            <input type="date"
                                   value={form.fechaValidez}
                                   onChange={e => setForm({ ...form, fechaValidez: e.target.value })}
                                   className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Descuento (%)</label>
                            <input type="number" min="0" max="100"
                                   value={form.descuento}
                                   onChange={e => setForm({ ...form, descuento: e.target.value })}
                                   className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Impuesto (%)</label>
                            <input type="number" min="0" max="100"
                                   value={form.impuesto}
                                   onChange={e => setForm({ ...form, impuesto: e.target.value })}
                                   className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Notas</label>
                            <textarea
                                value={form.notas}
                                onChange={e => setForm({ ...form, notas: e.target.value })}
                                rows={2}
                                placeholder="Observaciones adicionales..."
                                className="w-full px-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Detalles */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-slate-800">Servicios / Detalles</h3>
                        <button onClick={agregarDetalle}
                                className="text-sm text-blue-600 hover:text-blue-800 font-medium transition">
                            + Agregar línea
                        </button>
                    </div>

                    <div className="space-y-3">
                        {detalles.map((d, i) => (
                            <div key={i} className="grid grid-cols-12 gap-3 items-start p-3 bg-slate-50 rounded-xl">
                                {/* Servicio */}
                                <div className="col-span-3">
                                    <label className="block text-xs text-slate-500 mb-1">Servicio</label>
                                    <select
                                        value={d.servicioId}
                                        onChange={e => handleDetalleChange(i, 'servicioId', e.target.value)}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                                        <option value="">Personalizado</option>
                                        {servicios.map(s => (
                                            <option key={s.id} value={s.id}>{s.nombre}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Descripción */}
                                <div className="col-span-4">
                                    <label className="block text-xs text-slate-500 mb-1">Descripción *</label>
                                    <input type="text"
                                           value={d.descripcion}
                                           onChange={e => handleDetalleChange(i, 'descripcion', e.target.value)}
                                           placeholder="Descripción del servicio"
                                           className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                {/* Cantidad */}
                                <div className="col-span-1">
                                    <label className="block text-xs text-slate-500 mb-1">Cant.</label>
                                    <input type="number" min="1"
                                           value={d.cantidad}
                                           onChange={e => handleDetalleChange(i, 'cantidad', e.target.value)}
                                           className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                {/* Precio */}
                                <div className="col-span-2">
                                    <label className="block text-xs text-slate-500 mb-1">Precio Unit.</label>
                                    <input type="number" min="0" step="0.01"
                                           value={d.precioUnitario}
                                           onChange={e => handleDetalleChange(i, 'precioUnitario', e.target.value)}
                                           className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                {/* Subtotal */}
                                <div className="col-span-1">
                                    <label className="block text-xs text-slate-500 mb-1">Subtotal</label>
                                    <p className="px-3 py-2 text-xs font-bold text-slate-800">
                                        ${calcularSubtotalLinea(d).toFixed(2)}
                                    </p>
                                </div>

                                {/* Eliminar */}
                                <div className="col-span-1 pt-5">
                                    <button onClick={() => quitarDetalle(i)}
                                            className="text-red-400 hover:text-red-600 transition text-lg">
                                        ✕
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Totales */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                    <div className="flex justify-end">
                        <div className="w-64 space-y-2">
                            <div className="flex justify-between text-sm text-slate-600">
                                <span>Subtotal</span>
                                <span>${calcularSubtotal().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-slate-600">
                                <span>Descuento ({form.descuento}%)</span>
                                <span>-${(calcularSubtotal() * form.descuento / 100).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-slate-600">
                                <span>Impuesto ({form.impuesto}%)</span>
                                <span>+${((calcularSubtotal() - calcularSubtotal() * form.descuento / 100) * form.impuesto / 100).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg text-slate-800 border-t border-slate-200 pt-2">
                                <span>Total</span>
                                <span>${calcularTotal().toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {error && (
                    <p className="text-red-600 text-sm bg-red-50 px-4 py-3 rounded-xl border border-red-200">{error}</p>
                )}

                {/* Botones */}
                <div className="flex gap-3 justify-end">
                    <button onClick={() => navigate('/cotizaciones')}
                            className="px-6 py-3 border border-slate-300 text-slate-700 rounded-xl text-sm hover:bg-slate-50 transition">
                        Cancelar
                    </button>
                    <button onClick={handleGuardar} disabled={guardando}
                            className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50">
                        {guardando ? 'Creando...' : 'Crear Cotización'}
                    </button>
                </div>
            </div>
        </div>
    );
}