package com.ycorp.cotizaciones.service;

import com.ycorp.cotizaciones.entity.Servicio;
import com.ycorp.cotizaciones.repository.ServicioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ServicioService {

    private final ServicioRepository servicioRepository;

    public List<Servicio> listarActivos() {
        return servicioRepository.findByActivoTrue();
    }

    public List<Servicio> listarPorCategoria(String categoria) {
        return servicioRepository.findByCategoria(categoria);
    }

    public Servicio obtenerPorId(Integer id) {
        return servicioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Servicio no encontrado: " + id));
    }

    public Servicio guardar(Servicio servicio) {
        return servicioRepository.save(servicio);
    }

    public Servicio actualizar(Integer id, Servicio datos) {
        Servicio servicio = obtenerPorId(id);
        servicio.setNombre(datos.getNombre());
        servicio.setDescripcion(datos.getDescripcion());
        servicio.setPrecioBase(datos.getPrecioBase());
        servicio.setCategoria(datos.getCategoria());
        return servicioRepository.save(servicio);
    }

    public void eliminar(Integer id) {
        Servicio servicio = obtenerPorId(id);
        servicio.setActivo(false);
        servicioRepository.save(servicio);
    }
}