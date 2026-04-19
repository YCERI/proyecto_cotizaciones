package com.ycorp.cotizaciones.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Entity
@Table(name = "cotizacion_detalle")
@Data
public class CotizacionDetalle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "cotizacion_id", nullable = false)
    @JsonIgnoreProperties("detalles")
    private Cotizacion cotizacion;

    @ManyToOne
    @JoinColumn(name = "servicio_id")
    @JsonIgnoreProperties("id")
    private Servicio servicio;

    @Column(length = 255)
    private String descripcion;

    private Integer cantidad;

    @Column(name = "precio_unitario", precision = 10, scale = 2)
    private BigDecimal precioUnitario;

    @Column(precision = 10, scale = 2)
    private BigDecimal subtotal;
}