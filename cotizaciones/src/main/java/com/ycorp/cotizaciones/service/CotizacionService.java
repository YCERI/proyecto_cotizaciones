package com.ycorp.cotizaciones.service;

import com.ycorp.cotizaciones.entity.Cotizacion;
import com.ycorp.cotizaciones.entity.CotizacionDetalle;
import com.ycorp.cotizaciones.repository.CotizacionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CotizacionService {

    private final CotizacionRepository cotizacionRepository;

    public List<Cotizacion> listarTodas() {
        return cotizacionRepository.findAll();
    }

    public List<Cotizacion> listarPorCliente(Integer clienteId) {
        return cotizacionRepository.findByClienteId(clienteId);
    }

    public List<Cotizacion> listarPorEstado(Cotizacion.Estado estado) {
        return cotizacionRepository.findByEstado(estado);
    }

    public Cotizacion obtenerPorId(Integer id) {
        return cotizacionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cotizacion no encontrada: " + id));
    }

    @Transactional
    public Cotizacion guardar(Cotizacion cotizacion) {
        String numero = "COT-" + System.currentTimeMillis();
        cotizacion.setNumero(numero);
        cotizacion.setFechaEmision(LocalDate.now());
        cotizacion.setEstado(Cotizacion.Estado.borrador);
        calcularTotales(cotizacion);
        return cotizacionRepository.save(cotizacion);
    }

    @Transactional
    public Cotizacion cambiarEstado(Integer id, Cotizacion.Estado nuevoEstado) {
        Cotizacion cotizacion = obtenerPorId(id);
        cotizacion.setEstado(nuevoEstado);
        return cotizacionRepository.save(cotizacion);
    }

    private void calcularTotales(Cotizacion cotizacion) {
        if (cotizacion.getDetalles() == null) return;

        BigDecimal subtotal = cotizacion.getDetalles().stream()
                .map(CotizacionDetalle::getSubtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal descuento = cotizacion.getDescuento() != null
                ? cotizacion.getDescuento() : BigDecimal.ZERO;

        BigDecimal impuesto = cotizacion.getImpuesto() != null
                ? cotizacion.getImpuesto() : BigDecimal.ZERO;

        BigDecimal total = subtotal
                .subtract(subtotal.multiply(descuento.divide(BigDecimal.valueOf(100))))
                .multiply(BigDecimal.ONE.add(impuesto.divide(BigDecimal.valueOf(100))));

        cotizacion.setSubtotal(subtotal);
        cotizacion.setTotal(total);
    }
}