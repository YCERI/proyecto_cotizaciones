package com.ycorp.cotizaciones.repository;

import com.ycorp.cotizaciones.entity.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ClienteRepository extends JpaRepository<Cliente, Integer> {
    List<Cliente> findByActivoTrue();
    List<Cliente> findByNombreContainingIgnoreCase(String nombre);
    Optional<Cliente> findByCorreo(String correo);         // ← AGREGA
    boolean existsByCorreo(String correo);
}