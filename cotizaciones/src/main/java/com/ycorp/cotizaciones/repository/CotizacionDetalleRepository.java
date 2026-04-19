package com.ycorp.cotizaciones.repository;

import com.ycorp.cotizaciones.entity.CotizacionDetalle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CotizacionDetalleRepository extends JpaRepository<CotizacionDetalle, Integer> {
    List<CotizacionDetalle> findByCotizacionId(Integer cotizacionId);
}