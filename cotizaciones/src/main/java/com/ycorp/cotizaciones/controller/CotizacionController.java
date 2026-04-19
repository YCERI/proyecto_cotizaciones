package com.ycorp.cotizaciones.controller;

import com.ycorp.cotizaciones.service.PdfService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import com.ycorp.cotizaciones.entity.Cotizacion;
import com.ycorp.cotizaciones.service.CotizacionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;


@RestController
@RequestMapping("/api/cotizaciones")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CotizacionController {

    private final CotizacionService cotizacionService;
    private final PdfService pdfService;

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> descargarPdf(@PathVariable Integer id) {
        try {
            byte[] pdf = pdfService.generarPdf(id);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            headers.setContentDispositionFormData("attachment", "cotizacion-" + id + ".pdf");
            return ResponseEntity.ok().headers(headers).body(pdf);
        } catch (Exception e) {
            e.printStackTrace(); // ← ver error en consola
            return ResponseEntity.internalServerError()
                    .body(("Error: " + e.getMessage()).getBytes());
        }
    }

    @GetMapping
    public ResponseEntity<List<Cotizacion>> listar() {
        return ResponseEntity.ok(cotizacionService.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Cotizacion> obtener(@PathVariable Integer id) {
        return ResponseEntity.ok(cotizacionService.obtenerPorId(id));
    }

    @GetMapping("/cliente/{clienteId}")
    public ResponseEntity<List<Cotizacion>> porCliente(
            @PathVariable Integer clienteId) {
        return ResponseEntity.ok(cotizacionService.listarPorCliente(clienteId));
    }

    @GetMapping("/estado/{estado}")
    public ResponseEntity<List<Cotizacion>> porEstado(
            @PathVariable Cotizacion.Estado estado) {
        return ResponseEntity.ok(cotizacionService.listarPorEstado(estado));
    }

    @PostMapping
    public ResponseEntity<Cotizacion> crear(@RequestBody Cotizacion cotizacion) {
        return ResponseEntity.ok(cotizacionService.guardar(cotizacion));
    }

    @PatchMapping("/{id}/estado")
    public ResponseEntity<Cotizacion> cambiarEstado(
            @PathVariable Integer id,
            @RequestParam Cotizacion.Estado estado) {
        return ResponseEntity.ok(cotizacionService.cambiarEstado(id, estado));
    }
}