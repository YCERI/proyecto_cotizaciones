package com.ycorp.cotizaciones.dto;

import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class CotizacionPublicaRequest {
    private String notas;
    private LocalDate fechaValidez;
    private List<DetalleRequest> detalles;

    @Data
    public static class DetalleRequest {
        private Integer servicioId;
        private String descripcion;
        private Integer cantidad;
        private Double precioUnitario;
    }
}