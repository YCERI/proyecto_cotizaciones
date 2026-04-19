package com.ycorp.cotizaciones.service;

import com.itextpdf.text.*;
import com.itextpdf.text.pdf.*;
import com.ycorp.cotizaciones.entity.Cotizacion;
import com.ycorp.cotizaciones.entity.CotizacionDetalle;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
public class PdfService {

    private static final Font FONT_TITLE    = new Font(Font.FontFamily.HELVETICA, 20, Font.BOLD,   new BaseColor(30, 58, 95));
    private static final Font FONT_SUBTITLE = new Font(Font.FontFamily.HELVETICA, 11, Font.NORMAL, new BaseColor(80, 80, 80));
    private static final Font FONT_HEADER   = new Font(Font.FontFamily.HELVETICA, 10, Font.BOLD,   BaseColor.WHITE);
    private static final Font FONT_BODY     = new Font(Font.FontFamily.HELVETICA, 10, Font.NORMAL, new BaseColor(40, 40, 40));
    private static final Font FONT_BOLD     = new Font(Font.FontFamily.HELVETICA, 10, Font.BOLD,   new BaseColor(40, 40, 40));
    private static final Font FONT_TOTAL    = new Font(Font.FontFamily.HELVETICA, 12, Font.BOLD,   new BaseColor(30, 58, 95));
    private static final Font FONT_SMALL    = new Font(Font.FontFamily.HELVETICA,  8, Font.NORMAL, new BaseColor(120, 120, 120));

    private static final BaseColor COLOR_HEADER  = new BaseColor(30, 58, 95);
    private static final BaseColor COLOR_ROW_ALT = new BaseColor(240, 244, 250);
    private static final BaseColor COLOR_TOTAL   = new BaseColor(230, 240, 255);

    private final CotizacionService cotizacionService;

    public byte[] generarPdf(Integer cotizacionId) throws DocumentException {
        Cotizacion cot = cotizacionService.obtenerPorId(cotizacionId);

        Document doc = new Document(PageSize.A4, 50, 50, 60, 60);
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        PdfWriter.getInstance(doc, out);
        doc.open();

        agregarEncabezado(doc, cot);
        agregarEspaciado(doc);
        agregarDatosCliente(doc, cot);
        agregarEspaciado(doc);
        agregarTablaDetalles(doc, cot);
        agregarEspaciado(doc);
        agregarTotales(doc, cot);
        agregarEspaciado(doc);
        agregarNotas(doc, cot);
        agregarPiePagina(doc, cot);

        doc.close();
        return out.toByteArray();
    }

    // ─── ENCABEZADO ───────────────────────────────────────────────
    private void agregarEncabezado(Document doc, Cotizacion cot) throws DocumentException {
        PdfPTable header = new PdfPTable(2);
        header.setWidthPercentage(100);
        header.setWidths(new float[]{60, 40});

        // Lado izquierdo — empresa
        PdfPCell left = new PdfPCell();
        left.setBorder(Rectangle.NO_BORDER);
        left.setPadding(10);
        left.addElement(new Phrase("YCORP", FONT_TITLE));
        left.addElement(new Phrase("Desarrollo Web & Software", FONT_SUBTITLE));
        left.addElement(new Phrase("info@ycorp.com  |  www.ycorp.com", FONT_SMALL));
        header.addCell(left);

        // Lado derecho — número de cotización
        PdfPCell right = new PdfPCell();
        right.setBorder(Rectangle.NO_BORDER);
        right.setPadding(10);
        right.setHorizontalAlignment(Element.ALIGN_RIGHT);

        Font fontNum = new Font(Font.FontFamily.HELVETICA, 14, Font.BOLD, COLOR_HEADER);
        right.addElement(new Phrase("COTIZACIÓN", fontNum));
        right.addElement(new Phrase(cot.getNumero(), FONT_BOLD));

        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd/MM/yyyy");
        right.addElement(new Phrase("Emisión: " + (cot.getFechaEmision() != null ? cot.getFechaEmision().format(fmt) : "-"), FONT_BODY));
        right.addElement(new Phrase("Válida hasta: " + (cot.getFechaValidez() != null ? cot.getFechaValidez().format(fmt) : "-"), FONT_BODY));

        // Badge estado
        Font fontEstado = new Font(Font.FontFamily.HELVETICA, 10, Font.BOLD, new BaseColor(46, 125, 50));
        right.addElement(new Phrase("Estado: " + cot.getEstado().name().toUpperCase(), fontEstado));
        header.addCell(right);

        // Línea separadora
        PdfPTable linea = new PdfPTable(1);
        linea.setWidthPercentage(100);
        PdfPCell lineaCell = new PdfPCell(new Phrase(" "));
        lineaCell.setBorderWidthBottom(2f);
        lineaCell.setBorderColorBottom(COLOR_HEADER);
        lineaCell.setBorderWidthTop(0);
        lineaCell.setBorderWidthLeft(0);
        lineaCell.setBorderWidthRight(0);
        lineaCell.setPaddingBottom(4);
        linea.addCell(lineaCell);

        doc.add(header);
        doc.add(linea);
    }

    // ─── DATOS DEL CLIENTE ────────────────────────────────────────
    private void agregarDatosCliente(Document doc, Cotizacion cot) throws DocumentException {
        PdfPTable tabla = new PdfPTable(2);
        tabla.setWidthPercentage(100);
        tabla.setWidths(new float[]{50, 50});

        // Cliente
        PdfPCell clienteCell = new PdfPCell();
        clienteCell.setBorderColor(new BaseColor(200, 200, 200));
        clienteCell.setPadding(10);
        clienteCell.setBackgroundColor(new BaseColor(248, 250, 252));
        clienteCell.addElement(new Phrase("CLIENTE", FONT_BOLD));
        clienteCell.addElement(new Phrase(cot.getCliente().getNombre(), FONT_BODY));
        if (cot.getCliente().getEmpresa() != null)
            clienteCell.addElement(new Phrase(cot.getCliente().getEmpresa(), FONT_BODY));
        if (cot.getCliente().getCorreo() != null)
            clienteCell.addElement(new Phrase(cot.getCliente().getCorreo(), FONT_BODY));
        if (cot.getCliente().getTelefono() != null)
            clienteCell.addElement(new Phrase(cot.getCliente().getTelefono(), FONT_BODY));
        tabla.addCell(clienteCell);

        // Vendedor
        PdfPCell vendedorCell = new PdfPCell();
        vendedorCell.setBorderColor(new BaseColor(200, 200, 200));
        vendedorCell.setPadding(10);
        vendedorCell.addElement(new Phrase("PREPARADO POR", FONT_BOLD));
        vendedorCell.addElement(new Phrase(cot.getUsuario().getNombre(), FONT_BODY));
        vendedorCell.addElement(new Phrase(cot.getUsuario().getCorreo(), FONT_BODY));
        vendedorCell.addElement(new Phrase("Rol: " + cot.getUsuario().getRol().name(), FONT_BODY));
        tabla.addCell(vendedorCell);

        doc.add(tabla);
    }

    // ─── TABLA DE DETALLES ────────────────────────────────────────
    private void agregarTablaDetalles(Document doc, Cotizacion cot) throws DocumentException {
        PdfPTable tabla = new PdfPTable(5);
        tabla.setWidthPercentage(100);
        tabla.setWidths(new float[]{8, 36, 12, 22, 22});
        tabla.setSpacingBefore(10);

        // Encabezados
        String[] headers = {"#", "Descripción", "Cantidad", "Precio Unitario", "Subtotal"};
        for (String h : headers) {
            PdfPCell cell = new PdfPCell(new Phrase(h, FONT_HEADER));
            cell.setBackgroundColor(COLOR_HEADER);
            cell.setPadding(8);
            cell.setHorizontalAlignment(Element.ALIGN_CENTER);
            cell.setBorder(Rectangle.NO_BORDER);
            tabla.addCell(cell);
        }

        // Filas
        if (cot.getDetalles() != null) {
            int i = 1;
            for (CotizacionDetalle detalle : cot.getDetalles()) {
                BaseColor bg = (i % 2 == 0) ? COLOR_ROW_ALT : BaseColor.WHITE;

                addCell(tabla, String.valueOf(i), bg, Element.ALIGN_CENTER);
                addCell(tabla, detalle.getDescripcion() != null ? detalle.getDescripcion() :
                        (detalle.getServicio() != null ? detalle.getServicio().getNombre() : "-"), bg, Element.ALIGN_LEFT);
                addCell(tabla, String.valueOf(detalle.getCantidad()), bg, Element.ALIGN_CENTER);
                addCell(tabla, "$" + String.format("%.2f", detalle.getPrecioUnitario()), bg, Element.ALIGN_RIGHT);
                addCell(tabla, "$" + String.format("%.2f", detalle.getSubtotal()), bg, Element.ALIGN_RIGHT);
                i++;
            }
        }

        doc.add(tabla);
    }

    private void addCell(PdfPTable tabla, String text, BaseColor bg, int align) {
        PdfPCell cell = new PdfPCell(new Phrase(text, FONT_BODY));
        cell.setBackgroundColor(bg);
        cell.setPadding(7);
        cell.setHorizontalAlignment(align);
        cell.setBorderColor(new BaseColor(220, 220, 220));
        tabla.addCell(cell);
    }

    // ─── TOTALES ─────────────────────────────────────────────────
    private void agregarTotales(Document doc, Cotizacion cot) throws DocumentException {
        PdfPTable tabla = new PdfPTable(2);
        tabla.setWidthPercentage(45);
        tabla.setHorizontalAlignment(Element.ALIGN_RIGHT);
        tabla.setWidths(new float[]{55, 45});

        addTotalRow(tabla, "Subtotal:", "$" + format(cot.getSubtotal()), BaseColor.WHITE, FONT_BODY);
        addTotalRow(tabla, "Descuento:", "-" + format(cot.getDescuento()) + "%", BaseColor.WHITE, FONT_BODY);
        addTotalRow(tabla, "Impuesto:", "+" + format(cot.getImpuesto()) + "%", BaseColor.WHITE, FONT_BODY);

        // Fila total destacada
        PdfPCell labelTotal = new PdfPCell(new Phrase("TOTAL:", FONT_TOTAL));
        labelTotal.setBackgroundColor(COLOR_TOTAL);
        labelTotal.setPadding(10);
        labelTotal.setBorderColor(COLOR_HEADER);
        labelTotal.setHorizontalAlignment(Element.ALIGN_RIGHT);

        PdfPCell valorTotal = new PdfPCell(new Phrase("$" + format(cot.getTotal()), FONT_TOTAL));
        valorTotal.setBackgroundColor(COLOR_TOTAL);
        valorTotal.setPadding(10);
        valorTotal.setBorderColor(COLOR_HEADER);
        valorTotal.setHorizontalAlignment(Element.ALIGN_RIGHT);

        tabla.addCell(labelTotal);
        tabla.addCell(valorTotal);

        doc.add(tabla);
    }

    private void addTotalRow(PdfPTable tabla, String label, String value, BaseColor bg, Font font) {
        PdfPCell l = new PdfPCell(new Phrase(label, font));
        l.setBackgroundColor(bg);
        l.setPadding(6);
        l.setBorderColor(new BaseColor(220, 220, 220));
        l.setHorizontalAlignment(Element.ALIGN_RIGHT);

        PdfPCell v = new PdfPCell(new Phrase(value, font));
        v.setBackgroundColor(bg);
        v.setPadding(6);
        v.setBorderColor(new BaseColor(220, 220, 220));
        v.setHorizontalAlignment(Element.ALIGN_RIGHT);

        tabla.addCell(l);
        tabla.addCell(v);
    }

    // ─── NOTAS ───────────────────────────────────────────────────
    private void agregarNotas(Document doc, Cotizacion cot) throws DocumentException {
        if (cot.getNotas() == null || cot.getNotas().isEmpty()) return;

        PdfPTable tabla = new PdfPTable(1);
        tabla.setWidthPercentage(100);

        PdfPCell cell = new PdfPCell();
        cell.setPadding(10);
        cell.setBackgroundColor(new BaseColor(255, 253, 230));
        cell.setBorderColor(new BaseColor(200, 180, 0));
        cell.addElement(new Phrase("NOTAS:", FONT_BOLD));
        cell.addElement(new Phrase(cot.getNotas(), FONT_BODY));
        tabla.addCell(cell);

        doc.add(tabla);
    }

    // ─── PIE DE PÁGINA ───────────────────────────────────────────
    private void agregarPiePagina(Document doc, Cotizacion cot) throws DocumentException {
        doc.add(new Paragraph(" "));
        PdfPTable tabla = new PdfPTable(1);
        tabla.setWidthPercentage(100);

        PdfPCell cell = new PdfPCell(new Phrase(
                "Gracias por confiar en YCORP — Esta cotización es válida hasta " +
                        (cot.getFechaValidez() != null ? cot.getFechaValidez().format(DateTimeFormatter.ofPattern("dd/MM/yyyy")) : "-") +
                        " — www.ycorp.com",
                FONT_SMALL));
        cell.setHorizontalAlignment(Element.ALIGN_CENTER);
        cell.setBorderWidthTop(1f);
        cell.setBorderColorTop(COLOR_HEADER);
        cell.setBorderWidthBottom(0);
        cell.setBorderWidthLeft(0);
        cell.setBorderWidthRight(0);
        cell.setPadding(10);
        tabla.addCell(cell);

        doc.add(tabla);
    }

    private void agregarEspaciado(Document doc) throws DocumentException {
        doc.add(new Paragraph(" "));
    }

    private String format(java.math.BigDecimal value) {
        return value != null ? String.format("%.2f", value) : "0.00";
    }
}