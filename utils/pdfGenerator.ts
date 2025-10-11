/**
 * Generador de PDFs con PDFMake (alta calidad)
 * Crea pruebas de práctica CCSE en formato PDF profesional
 */

import * as pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
import { PreguntaSeleccionada } from '../types';
import { obtenerRespuestaCorrectaTexto, obtenerLetraOpcion } from '../lib/formatters';
import { CCSE_CONFIG, APP_METADATA } from '../constants';

// Configurar fuentes
(pdfMake as any).vfs = pdfFonts;

/**
 * Obtiene el nombre de la tarea para el PDF (formato corto)
 * Usa el id de la pregunta: t1_xxx = TAREA 1, t2_xxx = TAREA 2, t3_xxx = TAREA 3, t4_xxx = TAREA 4, t5_xxx = TAREA 5
 */
function obtenerNombreTareaPDF(pregunta: PreguntaSeleccionada): string {
  // El id siempre tiene el formato t1_xxx, t2_xxx, t3_xxx, t4_xxx o t5_xxx
  if (pregunta.id.startsWith('t1_')) return 'TAREA 1';
  if (pregunta.id.startsWith('t2_')) return 'TAREA 2';
  if (pregunta.id.startsWith('t3_')) return 'TAREA 3';
  if (pregunta.id.startsWith('t4_')) return 'TAREA 4';
  if (pregunta.id.startsWith('t5_')) return 'TAREA 5';
  return 'TAREA';
}

/**
 * Genera un PDF con una prueba completa de preguntas CCSE
 * Usa PDFMake para generar PDFs vectoriales de alta calidad
 * @param preguntas Array de preguntas seleccionadas para incluir en el PDF
 */
export function generarPDFPrueba(preguntas: PreguntaSeleccionada[]): void {
  const fechaActual = new Date().toLocaleDateString('es-ES');
  
  // Definición del documento
  const docDefinition: any = {
    pageSize: 'A4',
    pageMargins: [40, 60, 40, 60],
    
    // Encabezado en todas las páginas
    header: function(currentPage: number) {
      if (currentPage === 1) return null;
      return {
        margin: [40, 20, 40, 10],
        columns: [
          { text: 'PRUEBA DE PRÁCTICA - CCSE', style: 'headerSmall', width: '*' },
          { text: `Página ${currentPage}`, style: 'headerSmall', alignment: 'right', width: 'auto' }
        ]
      };
    },
    
    // Pie de página
    footer: function(currentPage: number, pageCount: number) {
      return {
        margin: [40, 10, 40, 20],
        columns: [
          { 
            text: '⚠️ Documento de práctica no oficial - CCSE Trainer', 
            style: 'footerText',
            width: '*'
          },
          { 
            text: `${currentPage} / ${pageCount}`, 
            style: 'footerText',
            alignment: 'right',
            width: 'auto'
          }
        ]
      };
    },
    
    content: [
      // ============ PORTADA ============
      {
        text: 'PRUEBA DE PRÁCTICA',
        style: 'mainTitle',
        alignment: 'center',
        margin: [0, 0, 0, 5]
      },
      {
        text: 'CCSE',
        style: 'mainTitle',
        alignment: 'center',
        margin: [0, 0, 0, 10]
      },
      {
        text: 'Conocimientos Constitucionales y Socioculturales de España',
        style: 'subtitle',
        alignment: 'center',
        margin: [0, 0, 0, 20]
      },
      
      // AVISO IMPORTANTE - NO OFICIAL
      {
        table: {
          widths: ['*'],
          body: [
            [{
              text: '⚠️ DOCUMENTO DE PRÁCTICA NO OFICIAL',
              fillColor: '#FFF3CD',
              color: '#856404',
              bold: true,
              alignment: 'center',
              margin: [10, 8, 10, 8],
              fontSize: 11
            }],
            [{
              text: `Generado por ${APP_METADATA.TITLE}\nNo está afiliado con el Instituto Cervantes`,
              fillColor: '#FFF3CD',
              color: '#856404',
              alignment: 'center',
              margin: [10, 5, 10, 8],
              fontSize: 9
            }]
          ]
        },
        layout: 'noBorders',
        margin: [0, 0, 0, 20]
      },
      
      // Línea separadora
      { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 1 }], margin: [0, 0, 0, 15] },
      
      // Información de la prueba
      {
        columns: [
          { text: `Fecha: ${fechaActual}`, style: 'infoText', width: '*' },
          { text: `Total de preguntas: ${preguntas.length}`, style: 'infoText', alignment: 'right', width: '*' }
        ],
        margin: [0, 0, 0, 8]
      },
      {
        columns: [
          { text: `Duración: ${CCSE_CONFIG.TIEMPO_LIMITE_MINUTOS} minutos`, style: 'infoText', width: '*' },
          { text: `Puntuación mínima: ${CCSE_CONFIG.ACIERTOS_MINIMOS} aciertos (${CCSE_CONFIG.PORCENTAJE_APROBACION}%)`, style: 'infoText', alignment: 'right', width: '*' }
        ],
        margin: [0, 0, 0, 20]
      },
      
      // INSTRUCCIONES
      { text: 'INSTRUCCIONES:', style: 'sectionTitle', margin: [0, 0, 0, 10] },
      {
        ul: [
          'Lea cuidadosamente cada pregunta antes de responder.',
          'Para las preguntas de opción múltiple, marque con una X la respuesta correcta.',
          'Para las preguntas de verdadero/falso, marque con una X la opción correcta.',
          'Solo hay una respuesta correcta para cada pregunta.',
          'Las preguntas sin respuesta se considerarán incorrectas.'
        ],
        style: 'instructions',
        margin: [0, 0, 0, 15]
      },
      
      // Línea separadora
      { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.5 }], margin: [0, 0, 0, 20] },
      
      // ============ PREGUNTAS ============
      ...generarContenidoPreguntas(preguntas),
      
      // Línea separadora final
      { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 1 }], margin: [0, 15, 0, 15], pageBreak: 'before' },
      
      // AVISO FINAL
      {
        text: '⚠️ IMPORTANTE - DOCUMENTO DE PRÁCTICA NO OFICIAL',
        style: 'warningTitle',
        alignment: 'center',
        margin: [0, 0, 0, 10]
      },
      {
        text: [
          { text: `Generado por ${APP_METADATA.TITLE} con fines educativos únicamente\n`, fontSize: 10 },
          { text: 'No es un examen oficial. No está afiliado con el Instituto Cervantes.\n', fontSize: 9 },
          { text: 'Para el examen oficial, visite: ', fontSize: 9 },
          { text: 'examenes.cervantes.es', fontSize: 9, color: '#0066CC', decoration: 'underline' }
        ],
        alignment: 'center',
        margin: [0, 0, 0, 30]
      },
      
      // ============ HOJA DE RESPUESTAS ============
      { text: 'HOJA DE RESPUESTAS - PRÁCTICA', style: 'mainTitle', alignment: 'center', margin: [0, 0, 0, 10], pageBreak: 'before' },
      { text: 'CCSE - Conocimientos Constitucionales y Socioculturales de España', style: 'subtitle', alignment: 'center', margin: [0, 0, 0, 15] },
      
      // Aviso en hoja de respuestas
      {
        text: '⚠️ Documento de práctica no oficial - Solo con fines educativos',
        color: '#856404',
        bold: true,
        alignment: 'center',
        fontSize: 9,
        margin: [0, 0, 0, 15]
      },
      
      { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.5 }], margin: [0, 0, 0, 15] },
      
      { text: 'RESPUESTAS CORRECTAS:', style: 'sectionTitle', margin: [0, 0, 0, 8] },
      { text: 'A continuación se muestran las respuestas correctas para cada pregunta:', style: 'normalText', margin: [0, 0, 0, 15] },
      
      // Tabla de respuestas
      ...generarTablaRespuestas(preguntas),
      
      // Aviso final en hoja de respuestas
      { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 1 }], margin: [0, 20, 0, 15] },
      {
        text: '⚠️ PRÁCTICA NO OFICIAL',
        color: '#856404',
        bold: true,
        alignment: 'center',
        fontSize: 10,
        margin: [0, 0, 0, 8]
      },
      {
        text: [
          { text: `Generado por ${APP_METADATA.TITLE} - Material de estudio únicamente\n`, fontSize: 9 },
          { text: 'No es un documento oficial. No está afiliado con instituciones oficiales.', fontSize: 9 }
        ],
        alignment: 'center'
      }
    ],
    
    // Estilos del documento
    styles: {
      mainTitle: {
        fontSize: 22,
        bold: true,
        color: '#1a1a1a'
      },
      subtitle: {
        fontSize: 12,
        color: '#4a4a4a'
      },
      sectionTitle: {
        fontSize: 14,
        bold: true,
        color: '#1a1a1a'
      },
      questionNumber: {
        fontSize: 12,
        bold: true,
        color: '#1a1a1a'
      },
      questionText: {
        fontSize: 11,
        lineHeight: 1.4,
        color: '#2a2a2a'
      },
      optionText: {
        fontSize: 10,
        lineHeight: 1.3,
        color: '#3a3a3a'
      },
      infoText: {
        fontSize: 10,
        color: '#4a4a4a'
      },
      instructions: {
        fontSize: 10,
        lineHeight: 1.3,
        color: '#3a3a3a'
      },
      normalText: {
        fontSize: 10,
        color: '#4a4a4a'
      },
      badge: {
        fontSize: 8,
        color: '#666666'
      },
      headerSmall: {
        fontSize: 8,
        color: '#999999'
      },
      footerText: {
        fontSize: 8,
        color: '#666666'
      },
      warningTitle: {
        fontSize: 11,
        bold: true,
        color: '#856404'
      }
    },
    
    defaultStyle: {
      font: 'Roboto'
    }
  };
  
  // Generar y descargar el PDF
  const nombreArchivo = `CCSE_Practica_${new Date().toISOString().split('T')[0]}.pdf`;
  (pdfMake as any).createPdf(docDefinition).download(nombreArchivo);
}

/**
 * Genera el contenido de las preguntas para el PDF
 */
function generarContenidoPreguntas(preguntas: PreguntaSeleccionada[]): any[] {
  const contenido: any[] = [];
  
  preguntas.forEach((pregunta, index) => {
    // Número de pregunta y badges
    contenido.push({
      columns: [
        { text: `Pregunta ${index + 1}`, style: 'questionNumber', width: 'auto' },
        { 
          text: pregunta.tipo === 'opcion_multiple' ? '(Opción Múltiple)' : '(Verdadero/Falso)', 
          style: 'badge',
          width: '*',
          margin: [5, 2, 0, 0]
        },
        { 
          text: `[${obtenerNombreTareaPDF(pregunta)}]`, 
          style: 'badge',
          alignment: 'right',
          width: 'auto',
          margin: [0, 2, 0, 0]
        }
      ],
      margin: [0, 0, 0, 8]
    });
    
    // Texto de la pregunta
    contenido.push({
      text: pregunta.pregunta,
      style: 'questionText',
      margin: [0, 0, 0, 10]
    });
    
    // Opciones
    if (pregunta.tipo === 'opcion_multiple' && pregunta.opciones) {
      pregunta.opciones.forEach((opcion, opcionIndex) => {
        contenido.push({
          columns: [
            { text: `${obtenerLetraOpcion(opcionIndex)})`, style: 'optionText', width: 20, bold: true },
            { text: opcion, style: 'optionText', width: '*' }
          ],
          margin: [10, 0, 0, 5]
        });
      });
    } else {
      // Verdadero/Falso
      contenido.push({
        columns: [
          { text: 'A)', style: 'optionText', width: 20, bold: true },
          { text: 'Verdadero', style: 'optionText', width: '*' }
        ],
        margin: [10, 0, 0, 5]
      });
      contenido.push({
        columns: [
          { text: 'B)', style: 'optionText', width: 20, bold: true },
          { text: 'Falso', style: 'optionText', width: '*' }
        ],
        margin: [10, 0, 0, 5]
      });
    }
    
    // Línea separadora entre preguntas (excepto la última)
    if (index < preguntas.length - 1) {
      contenido.push({
        canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.3, dash: { length: 3 } }],
        margin: [0, 15, 0, 15]
      });
    }
  });
  
  return contenido;
}

/**
 * Genera la tabla de respuestas para el PDF
 */
function generarTablaRespuestas(preguntas: PreguntaSeleccionada[]): any[] {
  const filas: any[][] = [];
  
  // Encabezado de la tabla
  filas.push([
    { text: '#', style: 'tableHeader', bold: true, fillColor: '#f0f0f0' },
    { text: 'Respuesta Correcta', style: 'tableHeader', bold: true, fillColor: '#f0f0f0' },
    { text: 'Tipo', style: 'tableHeader', bold: true, fillColor: '#f0f0f0' },
    { text: 'Tarea', style: 'tableHeader', bold: true, fillColor: '#f0f0f0' }
  ]);
  
  // Filas de respuestas
  preguntas.forEach((pregunta, index) => {
    const respuestaCorrecta = obtenerRespuestaCorrectaTexto(pregunta);
    let respuestaTexto = '';
    
    if (pregunta.tipo === 'opcion_multiple') {
      const indiceCorrecto = pregunta.respuestaCorrecta as number;
      const letra = obtenerLetraOpcion(indiceCorrecto);
      respuestaTexto = `${letra}) ${respuestaCorrecta}`;
    } else {
      respuestaTexto = respuestaCorrecta;
    }
    
    const tipoTexto = pregunta.tipo === 'opcion_multiple' ? 'Opción Múltiple' : 'V/F';
    const tareaTexto = obtenerNombreTareaPDF(pregunta);
    
    filas.push([
      { text: (index + 1).toString(), fontSize: 9 },
      { text: respuestaTexto, fontSize: 9 },
      { text: tipoTexto, fontSize: 8 },
      { text: tareaTexto, fontSize: 8 }
    ]);
  });
  
  return [{
    table: {
      headerRows: 1,
      widths: [30, '*', 80, 60],
      body: filas
    },
    layout: {
      hLineWidth: function(i: number, node: any) {
        return (i === 0 || i === node.table.body.length) ? 1 : 0.5;
      },
      vLineWidth: function() {
        return 0.5;
      },
      hLineColor: function() {
        return '#cccccc';
      },
      vLineColor: function() {
        return '#cccccc';
      },
      paddingLeft: function() { return 8; },
      paddingRight: function() { return 8; },
      paddingTop: function() { return 5; },
      paddingBottom: function() { return 5; }
    },
    margin: [0, 0, 0, 15]
  }];
}
