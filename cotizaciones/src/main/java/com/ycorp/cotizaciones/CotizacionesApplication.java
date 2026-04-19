package com.ycorp.cotizaciones;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication   // ← esta anotación es clave
public class
CotizacionesApplication {

	public static void main(String[] args) {
		SpringApplication.run(CotizacionesApplication.class, args);
	}
}