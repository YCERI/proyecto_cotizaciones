package com.ycorp.cotizaciones.dto;

import lombok.Data;

@Data
public class RegistroClienteRequest {
    private String nombre;
    private String empresa;
    private String correo;
    private String telefono;
    private String direccion;
    private String password;
}