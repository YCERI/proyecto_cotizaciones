package com.ycorp.cotizaciones.repository;

import com.ycorp.cotizaciones.entity.Cotizacion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface CotizacionRepository extends JpaRepository<Cotizacion, Integer> {
    Optional<Cotizacion> findByNumero(String numero);
    List<Cotizacion> findByClienteId(Integer clienteId);
    List<Cotizacion> findByUsuarioId(Integer usuarioId);
    List<Cotizacion> findByEstado(Cotizacion.Estado estado);
}