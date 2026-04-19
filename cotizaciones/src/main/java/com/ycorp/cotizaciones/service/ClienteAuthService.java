package com.ycorp.cotizaciones.service;

import com.ycorp.cotizaciones.config.JwtUtil;
import com.ycorp.cotizaciones.dto.CotizacionPublicaRequest;
import com.ycorp.cotizaciones.dto.LoginRequest;
import com.ycorp.cotizaciones.dto.LoginResponse;
import com.ycorp.cotizaciones.dto.RegistroClienteRequest;
import com.ycorp.cotizaciones.entity.Cliente;
import com.ycorp.cotizaciones.entity.Cotizacion;
import com.ycorp.cotizaciones.entity.CotizacionDetalle;
import com.ycorp.cotizaciones.entity.Servicio;
import com.ycorp.cotizaciones.repository.ClienteRepository;
import com.ycorp.cotizaciones.repository.CotizacionRepository;
import com.ycorp.cotizaciones.repository.ServicioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ClienteAuthService {

    private final ClienteRepository    clienteRepository;
    private final CotizacionRepository cotizacionRepository;
    private final ServicioRepository   servicioRepository;
    private final PasswordEncoder      passwordEncoder;
    private final JwtUtil              jwtUtil;

    // ── REGISTRO ──────────────────────────────────────────────────
    public LoginResponse registrar(RegistroClienteRequest req) {
        if (clienteRepository.existsByCorreo(req.getCorreo())) {
            throw new RuntimeException("Ya existe una cuenta con ese correo");
        }

        Cliente cliente = new Cliente();
        cliente.setNombre(req.getNombre());
        cliente.setEmpresa(req.getEmpresa());
        cliente.setCorreo(req.getCorreo());
        cliente.setTelefono(req.getTelefono());
        cliente.setDireccion(req.getDireccion());
        cliente.setPasswordHash(passwordEncoder.encode(req.getPassword()));
        clienteRepository.save(cliente);

        String token = jwtUtil.generateToken(cliente.getCorreo(), "cliente");
        return new LoginResponse(token, cliente.getCorreo(), "cliente", cliente.getNombre());
    }

    // ── LOGIN CLIENTE ─────────────────────────────────────────────
    public LoginResponse loginCliente(LoginRequest req) {
        Cliente cliente = clienteRepository.findByCorreo(req.getCorreo())
                .orElseThrow(() -> new RuntimeException("Credenciales incorrectas"));

        if (!passwordEncoder.matches(req.getPassword(), cliente.getPasswordHash())) {
            throw new RuntimeException("Credenciales incorrectas");
        }
        if (!cliente.getActivo()) {
            throw new RuntimeException("Cuenta inactiva");
        }

        String token = jwtUtil.generateToken(cliente.getCorreo(), "cliente");
        return new LoginResponse(token, cliente.getCorreo(), "cliente", cliente.getNombre());
    }

    // ── MIS COTIZACIONES ──────────────────────────────────────────
    public List<Cotizacion> misCotizaciones(String correo) {
        Cliente cliente = clienteRepository.findByCorreo(correo)
                .orElseThrow(() -> new RuntimeException("Cliente no encontrado"));
        return cotizacionRepository.findByClienteId(cliente.getId());
    }

    // ── CREAR COTIZACIÓN ──────────────────────────────────────────
    @Transactional
    public Cotizacion crearCotizacion(String correo, CotizacionPublicaRequest req) {
        Cliente cliente = clienteRepository.findByCorreo(correo)
                .orElseThrow(() -> new RuntimeException("Cliente no encontrado"));

        Cotizacion cot = new Cotizacion();
        cot.setCliente(cliente);
        cot.setNumero("COT-" + System.currentTimeMillis());
        cot.setFechaEmision(LocalDate.now());
        cot.setFechaValidez(req.getFechaValidez());
        cot.setEstado(Cotizacion.Estado.borrador);
        cot.setNotas(req.getNotas());
        cot.setDescuento(BigDecimal.ZERO);
        cot.setImpuesto(new BigDecimal("15"));

        // Detalles
        List<CotizacionDetalle> detalles = new ArrayList<>();
        BigDecimal subtotal = BigDecimal.ZERO;

        for (CotizacionPublicaRequest.DetalleRequest d : req.getDetalles()) {
            CotizacionDetalle detalle = new CotizacionDetalle();

            if (d.getServicioId() != null) {
                Servicio srv = servicioRepository.findById(d.getServicioId()).orElse(null);
                detalle.setServicio(srv);
            }

            detalle.setDescripcion(d.getDescripcion());
            detalle.setCantidad(d.getCantidad());
            detalle.setPrecioUnitario(BigDecimal.valueOf(d.getPrecioUnitario()));

            BigDecimal sub = BigDecimal.valueOf(d.getPrecioUnitario())
                    .multiply(BigDecimal.valueOf(d.getCantidad()));
            detalle.setSubtotal(sub);
            detalle.setCotizacion(cot);
            detalles.add(detalle);
            subtotal = subtotal.add(sub);
        }

        // Calcular total con 15% IVA
        BigDecimal impuesto = subtotal.multiply(new BigDecimal("0.15"));
        cot.setSubtotal(subtotal);
        cot.setTotal(subtotal.add(impuesto));
        cot.setDetalles(detalles);

        return cotizacionRepository.save(cot);
    }

    // ── PERFIL ────────────────────────────────────────────────────
    public Cliente perfil(String correo) {
        return clienteRepository.findByCorreo(correo)
                .orElseThrow(() -> new RuntimeException("Cliente no encontrado"));
    }
}