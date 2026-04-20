-- phpMyAdmin SQL Dump
-- version 5.2.3-1.fc42
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost
-- Tiempo de generación: 20-04-2026 a las 04:10:35
-- Versión del servidor: 10.11.16-MariaDB
-- Versión de PHP: 8.4.20

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `db_cotizaciones`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `clientes`
--

CREATE TABLE `clientes` (
  `id` int(11) NOT NULL,
  `nombre` varchar(150) NOT NULL,
  `empresa` varchar(150) DEFAULT NULL,
  `correo` varchar(100) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `direccion` text DEFAULT NULL,
  `password_hash` varchar(255) DEFAULT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `creado_en` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `clientes`
--

INSERT INTO `clientes` (`id`, `nombre`, `empresa`, `correo`, `telefono`, `direccion`, `password_hash`, `activo`, `creado_en`) VALUES
(1, 'Juan Perez', 'Perez & Asociados', 'juan.perez@perez.com', '0991234567', 'Av. 10 de Agosto 123, Quito', NULL, 1, '2026-04-06 13:27:24'),
(2, 'Ana Gomez', 'Gomez Consulting', 'ana.gomez@gomezco.com', '0987654321', 'Calle Sucre 45, Guayaquil', NULL, 1, '2026-04-06 13:27:24'),
(3, 'Pedro Sanchez', 'TecnoSoluciones S.A.', 'pedro@tecnosoluciones.com', '0976543210', 'Av. Patria 678, Quito', NULL, 1, '2026-04-06 13:27:24'),
(4, 'Laura Torres', 'Torres Digital', 'laura@torresdigital.com', '0965432109', 'Bolivar 321, Cuenca', NULL, 1, '2026-04-06 13:27:24'),
(5, 'Diego Flores', 'Flores Importaciones', 'diego@floresimport.com', '0954321098', 'Av. America 90, Quito', NULL, 1, '2026-04-06 13:27:24'),
(6, 'Carla Vega', 'Vega & Partners', 'carla@vegapartners.com', '0943210987', 'Av. Eloy Alfaro 55, Quito', NULL, 1, '2026-04-06 13:27:24'),
(7, 'Marco Ruiz', 'Ruiz Inversiones', 'marco@ruizinv.com', '0932109876', 'Calle Guayaquil 200, Loja', NULL, 1, '2026-04-06 13:27:24'),
(8, 'Sofia Castillo', 'CastilloTech', 'sofia@castillotech.com', '0921098765', 'Juan Leon Mera 400, Quito', NULL, 1, '2026-04-06 13:27:24'),
(9, 'Pedro Cliente', 'Mi Empresa', 'pedro@gmail.com', '0991234567', NULL, '$2a$10$GzcCXB58p.ftomgpeWcLM.GvSLV99R8tTMtXAYbAmkTJd7s1ebiVy', 1, '2026-04-18 21:34:48'),
(10, 'Migel', 'Tesla', 'migelAs@tesla.com', '0980916057', 'av.Rocafuerte', '$2a$10$FIGRIDwyg629fPIbDuqTZuyUA0IfJlJ2ZhvP6Xuh41YFCfDEGLjUK', 1, '2026-04-18 21:55:18'),
(11, 'Jefrey', 'Meta', 'jefrey.gavilanez@ueb.edu.ec', '0980916057', 'av.Rocafuerte', '$2a$10$K.r5UlEiCXdZCuThM0NTDujJSakRqKivdm2UDHYz5B/5SHq.XMgKG', 1, '2026-04-19 22:50:15');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cotizaciones`
--

CREATE TABLE `cotizaciones` (
  `id` int(11) NOT NULL,
  `numero` varchar(20) NOT NULL,
  `cliente_id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `fecha_emision` date NOT NULL,
  `fecha_validez` date NOT NULL,
  `subtotal` decimal(10,2) NOT NULL DEFAULT 0.00,
  `descuento` decimal(5,2) NOT NULL DEFAULT 0.00,
  `impuesto` decimal(5,2) NOT NULL DEFAULT 12.00,
  `total` decimal(10,2) NOT NULL DEFAULT 0.00,
  `estado` enum('borrador','enviada','aprobada','rechazada','vencida') NOT NULL DEFAULT 'borrador',
  `notas` text DEFAULT NULL,
  `creado_en` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `cotizaciones`
--

INSERT INTO `cotizaciones` (`id`, `numero`, `cliente_id`, `usuario_id`, `fecha_emision`, `fecha_validez`, `subtotal`, `descuento`, `impuesto`, `total`, `estado`, `notas`, `creado_en`) VALUES
(1, 'COT-2024-001', 1, 2, '2024-11-01', '2024-11-15', 3700.00, 0.00, 12.00, 4144.00, 'aprobada', 'Cliente requiere entrega en 30 dias. Incluye capacitacion.', '2026-04-06 13:27:24'),
(2, 'COT-2024-002', 3, 2, '2024-11-05', '2024-11-19', 7000.00, 5.00, 12.00, 7448.00, 'aprobada', 'Descuento especial por ser cliente nuevo con proyecto grande.', '2026-04-06 13:27:24'),
(3, 'COT-2024-003', 5, 3, '2024-11-10', '2024-11-24', 1630.00, 0.00, 12.00, 1825.60, 'borrador', NULL, '2026-04-06 13:27:24'),
(4, 'COT-2024-004', 2, 2, '2024-10-15', '2024-10-29', 4200.00, 0.00, 12.00, 4704.00, 'rechazada', 'El cliente decidio no continuar con el proyecto.', '2026-04-06 13:27:24'),
(5, 'COT-2024-005', 4, 3, '2024-11-12', '2024-11-26', 5150.00, 10.00, 12.00, 5176.48, 'aprobada', 'Proyecto urgente. Plazo de entrega 45 dias.', '2026-04-06 13:27:24');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cotizacion_detalle`
--

CREATE TABLE `cotizacion_detalle` (
  `id` int(11) NOT NULL,
  `cotizacion_id` int(11) NOT NULL,
  `servicio_id` int(11) NOT NULL,
  `descripcion` varchar(255) NOT NULL,
  `cantidad` int(11) NOT NULL DEFAULT 1,
  `precio_unitario` decimal(10,2) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `cotizacion_detalle`
--

INSERT INTO `cotizacion_detalle` (`id`, `cotizacion_id`, `servicio_id`, `descripcion`, `cantidad`, `precio_unitario`, `subtotal`) VALUES
(1, 1, 1, 'Sitio web corporativo', 1, 1200.00, 1200.00),
(2, 1, 11, 'Hosting y dominio anual', 1, 180.00, 180.00),
(3, 1, 9, 'Capacitacion del sistema', 2, 200.00, 400.00),
(4, 1, 4, 'Mantenimiento web mensual', 12, 150.00, 1800.00),
(5, 1, 3, 'Landing page', 1, 450.00, 450.00),
(6, 2, 5, 'Sistema de facturacion', 1, 4200.00, 4200.00),
(7, 2, 6, 'Sistema de inventario', 1, 2800.00, 2800.00),
(8, 3, 3, 'Landing page', 1, 450.00, 450.00),
(9, 3, 11, 'Hosting y dominio anual', 1, 180.00, 180.00),
(10, 3, 12, 'Diseno de logo corporativo', 1, 280.00, 280.00),
(11, 3, 4, 'Mantenimiento web mensual', 6, 150.00, 900.00),
(12, 4, 5, 'Sistema de facturacion', 1, 4200.00, 4200.00),
(13, 5, 7, 'Sistema de nomina', 1, 3200.00, 3200.00),
(14, 5, 8, 'Panel de reportes / Dashboard', 1, 950.00, 950.00),
(15, 5, 10, 'Migracion de datos', 1, 350.00, 350.00),
(16, 5, 9, 'Capacitacion del sistema', 2, 200.00, 400.00),
(17, 5, 11, 'Hosting y dominio anual', 1, 180.00, 180.00),
(18, 5, 12, 'Diseno de logo corporativo', 1, 280.00, 280.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `servicios`
--

CREATE TABLE `servicios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(150) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `precio_base` decimal(10,2) NOT NULL DEFAULT 0.00,
  `categoria` varchar(80) DEFAULT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `creado_en` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `servicios`
--

INSERT INTO `servicios` (`id`, `nombre`, `descripcion`, `precio_base`, `categoria`, `activo`, `creado_en`) VALUES
(1, 'Sitio web corporativo', 'Desarrollo de sitio web institucional con hasta 5 paginas, diseno responsivo y formulario de contacto.', 1200.00, 'Desarrollo Web', 1, '2026-04-06 13:27:24'),
(2, 'Tienda virtual (E-commerce)', 'Plataforma de ventas online con carrito de compras, pagos en linea y panel de administracion.', 3500.00, 'Desarrollo Web', 1, '2026-04-06 13:27:24'),
(3, 'Landing page', 'Pagina de aterrizaje optimizada para conversion, con diseno personalizado y formulario de captacion.', 450.00, 'Desarrollo Web', 1, '2026-04-06 13:27:24'),
(4, 'Mantenimiento web mensual', 'Actualizaciones de contenido, copias de seguridad y soporte tecnico mensual.', 150.00, 'Mantenimiento', 1, '2026-04-06 13:27:24'),
(5, 'Sistema de facturacion', 'Software a medida para emision de facturas, notas de credito y reportes contables basicos.', 4200.00, 'Software Empresarial', 1, '2026-04-06 13:27:24'),
(6, 'Sistema de inventario', 'Control de stock, entradas y salidas de productos, alertas de stock minimo y reportes.', 2800.00, 'Software Empresarial', 1, '2026-04-06 13:27:24'),
(7, 'Sistema de nomina', 'Gestion de empleados, calculo de sueldos, roles de pago y reportes para el IESS.', 3200.00, 'Software Empresarial', 1, '2026-04-06 13:27:24'),
(8, 'Panel de reportes / Dashboard', 'Modulo de indicadores y graficas en tiempo real integrado a sistema existente.', 950.00, 'Software Empresarial', 1, '2026-04-06 13:27:24'),
(9, 'Capacitacion del sistema', 'Sesion de entrenamiento al equipo del cliente, incluye manual de usuario digital.', 200.00, 'Capacitacion', 1, '2026-04-06 13:27:24'),
(10, 'Migracion de datos', 'Importacion y limpieza de datos desde sistema anterior o archivos Excel.', 350.00, 'Datos', 1, '2026-04-06 13:27:24'),
(11, 'Hosting y dominio anual', 'Servidor web compartido con 10 GB de almacenamiento, SSL incluido y dominio .com.ec.', 180.00, 'Infraestructura', 1, '2026-04-06 13:27:24'),
(12, 'Diseno de logo corporativo', 'Creacion de identidad visual: logo en vectores, paleta de colores y tipografia.', 280.00, 'Diseno', 1, '2026-04-06 13:27:24');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `rol` enum('admin','vendedor','gerente') NOT NULL DEFAULT 'vendedor',
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `creado_en` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `correo`, `password_hash`, `rol`, `activo`, `creado_en`) VALUES
(1, 'Administrador General', 'admin@empresa.com', '$2a$10$khhyOn4B0l7fKOdhMDjXUu7POAwoh6xdTgVKGuJz8Zeb0QpARf5yy', 'admin', 1, '2026-04-06 13:27:23'),
(2, 'Maria Lopez', 'maria@empresa.com', '$2a$10$khhyOn4B0l7fKOdhMDjXUu7POAwoh6xdTgVKGuJz8Zeb0QpARf5yy', 'vendedor', 1, '2026-04-06 13:27:23'),
(3, 'Carlos Mendoza', 'carlos@empresa.com', '$2a$10$khhyOn4B0l7fKOdhMDjXUu7POAwoh6xdTgVKGuJz8Zeb0QpARf5yy', 'vendedor', 1, '2026-04-06 13:27:23'),
(4, 'Roberto Gerente', 'gerente@empresa.com', '$2a$10$khhyOn4B0l7fKOdhMDjXUu7POAwoh6xdTgVKGuJz8Zeb0QpARf5yy', 'gerente', 1, '2026-04-06 13:27:23'),
(5, 'Administrador', 'admin@ycorp.com', '$2a$10$khhyOn4B0l7fKOdhMDjXUu7POAwoh6xdTgVKGuJz8Zeb0QpARf5yy', 'admin', 1, '2026-04-18 17:14:11');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `clientes`
--
ALTER TABLE `clientes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `correo` (`correo`);

--
-- Indices de la tabla `cotizaciones`
--
ALTER TABLE `cotizaciones`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `numero` (`numero`),
  ADD KEY `idx_cotizaciones_cliente` (`cliente_id`),
  ADD KEY `idx_cotizaciones_usuario` (`usuario_id`),
  ADD KEY `idx_cotizaciones_estado` (`estado`);

--
-- Indices de la tabla `cotizacion_detalle`
--
ALTER TABLE `cotizacion_detalle`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_det_servicio` (`servicio_id`),
  ADD KEY `idx_detalle_cotizacion` (`cotizacion_id`);

--
-- Indices de la tabla `servicios`
--
ALTER TABLE `servicios`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `correo` (`correo`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `clientes`
--
ALTER TABLE `clientes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `cotizaciones`
--
ALTER TABLE `cotizaciones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `cotizacion_detalle`
--
ALTER TABLE `cotizacion_detalle`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT de la tabla `servicios`
--
ALTER TABLE `servicios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `cotizaciones`
--
ALTER TABLE `cotizaciones`
  ADD CONSTRAINT `fk_cot_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `clientes` (`id`),
  ADD CONSTRAINT `fk_cot_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`);

--
-- Filtros para la tabla `cotizacion_detalle`
--
ALTER TABLE `cotizacion_detalle`
  ADD CONSTRAINT `fk_det_cotizacion` FOREIGN KEY (`cotizacion_id`) REFERENCES `cotizaciones` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_det_servicio` FOREIGN KEY (`servicio_id`) REFERENCES `servicios` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
