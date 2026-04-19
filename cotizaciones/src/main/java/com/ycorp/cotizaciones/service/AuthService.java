package com.ycorp.cotizaciones.service;

import com.ycorp.cotizaciones.config.JwtUtil;
import com.ycorp.cotizaciones.dto.LoginRequest;
import com.ycorp.cotizaciones.dto.LoginResponse;
import com.ycorp.cotizaciones.entity.Usuario;
import com.ycorp.cotizaciones.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public LoginResponse login(LoginRequest request) {
        Usuario usuario = usuarioRepository.findByCorreo(request.getCorreo())
                .orElseThrow(() -> new RuntimeException("Credenciales incorrectas"));

        if (!passwordEncoder.matches(request.getPassword(), usuario.getPasswordHash())) {
            throw new RuntimeException("Credenciales incorrectas");
        }

        if (!usuario.getActivo()) {
            throw new RuntimeException("Usuario inactivo");
        }

        String token = jwtUtil.generateToken(
                usuario.getCorreo(),
                usuario.getRol().name()
        );

        return new LoginResponse(
                token,
                usuario.getCorreo(),
                usuario.getRol().name(),
                usuario.getNombre()
        );
    }
}