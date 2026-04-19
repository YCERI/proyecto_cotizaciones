package com.ycorp.cotizaciones.controller;

import com.ycorp.cotizaciones.config.JwtUtil;
import com.ycorp.cotizaciones.dto.CotizacionPublicaRequest;
import com.ycorp.cotizaciones.dto.LoginRequest;
import com.ycorp.cotizaciones.dto.LoginResponse;
import com.ycorp.cotizaciones.dto.RegistroClienteRequest;
import com.ycorp.cotizaciones.entity.Cliente;
import com.ycorp.cotizaciones.entity.Cotizacion;
import com.ycorp.cotizaciones.entity.Servicio;
import com.ycorp.cotizaciones.service.ClienteAuthService;
import com.ycorp.cotizaciones.service.ServicioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/portal")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PortalClienteController {

    private final ClienteAuthService clienteAuthService;
    private final ServicioService    servicioService;
    private final JwtUtil            jwtUtil;

    // ── REGISTRO ──────────────────────────────────────────────────
    @PostMapping("/registro")
    public ResponseEntity<?> registro(@RequestBody RegistroClienteRequest req) {
        try {
            return ResponseEntity.ok(clienteAuthService.registrar(req));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // ── LOGIN ─────────────────────────────────────────────────────
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        try {
            return ResponseEntity.ok(clienteAuthService.loginCliente(req));
        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("error", e.getMessage()));
        }
    }

    // ── CATÁLOGO DE SERVICIOS (PÚBLICO) ───────────────────────────
    @GetMapping("/servicios")
    public ResponseEntity<List<Servicio>> catalogo() {
        return ResponseEntity.ok(servicioService.listarActivos());
    }

    // ── MIS COTIZACIONES ──────────────────────────────────────────
    @GetMapping("/mis-cotizaciones")
    public ResponseEntity<?> misCotizaciones(
            @RequestHeader("Authorization") String authHeader) {
        try {
            String correo = extraerCorreo(authHeader);
            return ResponseEntity.ok(clienteAuthService.misCotizaciones(correo));
        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("error", e.getMessage()));
        }
    }

    // ── CREAR COTIZACIÓN ──────────────────────────────────────────
    @PostMapping("/cotizacion")
    public ResponseEntity<?> crearCotizacion(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody CotizacionPublicaRequest req) {
        try {
            String correo = extraerCorreo(authHeader);
            Cotizacion cot = clienteAuthService.crearCotizacion(correo, req);
            return ResponseEntity.ok(cot);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // ── PERFIL ────────────────────────────────────────────────────
    @GetMapping("/perfil")
    public ResponseEntity<?> perfil(
            @RequestHeader("Authorization") String authHeader) {
        try {
            String correo = extraerCorreo(authHeader);
            Cliente cliente = clienteAuthService.perfil(correo);
            return ResponseEntity.ok(cliente);
        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("error", e.getMessage()));
        }
    }

    // ── HELPER ────────────────────────────────────────────────────
    private String extraerCorreo(String authHeader) {
        String token = authHeader.replace("Bearer ", "");
        return jwtUtil.extractCorreo(token);
    }
}