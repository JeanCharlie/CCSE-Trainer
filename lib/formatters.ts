/**
 * Funciones de formateo
 * Centraliza todas las funciones que formatean datos para mostrarlos
 */

import { PreguntaSeleccionada } from '../types';

/**
 * Formatea el tiempo en milisegundos a formato MM:SS
 */
export function formatearTiempo(milisegundos: number): string {
  const minutos = Math.floor(milisegundos / 60000);
  const segundos = Math.floor((milisegundos % 60000) / 1000);
  return `${minutos}:${segundos.toString().padStart(2, '0')}`;
}

/**
 * Obtiene el color según el porcentaje de acierto
 */
export function obtenerColorAcierto(porcentaje: number): string {
  if (porcentaje >= 80) return 'text-green-600';
  if (porcentaje >= 60) return 'text-yellow-600';
  return 'text-red-600';
}

/**
 * Obtiene el texto de la respuesta del usuario
 */
export function obtenerRespuestaTexto(pregunta: PreguntaSeleccionada): string {
  if (pregunta.respuestaUsuario === undefined) return 'Sin responder';
  
  if (pregunta.tipo === 'opcion_multiple') {
    return pregunta.opciones?.[pregunta.respuestaUsuario as number] || 'Sin responder';
  } else if (pregunta.tipo === 'verdadero_falso') {
    return (pregunta.respuestaUsuario as boolean) ? 'Verdadero' : 'Falso';
  }
  
  return 'Sin responder';
}

/**
 * Obtiene el texto de la respuesta correcta
 */
export function obtenerRespuestaCorrectaTexto(pregunta: PreguntaSeleccionada): string {
  if (pregunta.tipo === 'opcion_multiple') {
    return pregunta.opciones?.[pregunta.respuestaCorrecta as number] || '';
  } else if (pregunta.tipo === 'verdadero_falso') {
    return (pregunta.respuestaCorrecta as boolean) ? 'Verdadero' : 'Falso';
  }
  return '';
}

/**
 * Obtiene el nombre de la tarea basado en el ID de la pregunta
 * El id tiene formato t1_xxx, t2_xxx, t3_xxx, t4_xxx o t5_xxx
 */
export function obtenerNombreTarea(pregunta: PreguntaSeleccionada): string {
  // Usar el id directamente, es más confiable (t1_xxx, t2_xxx, t3_xxx, t4_xxx, t5_xxx)
  if (pregunta.id.startsWith('t1_')) return 'Tarea 1';
  if (pregunta.id.startsWith('t2_')) return 'Tarea 2';
  if (pregunta.id.startsWith('t3_')) return 'Tarea 3';
  if (pregunta.id.startsWith('t4_')) return 'Tarea 4';
  if (pregunta.id.startsWith('t5_')) return 'Tarea 5';
  
  return 'Tarea';
}

/**
 * Obtiene el nombre completo de la tarea con su descripción
 * El id tiene formato t1_xxx, t2_xxx, t3_xxx, t4_xxx o t5_xxx
 */
export function obtenerNombreTareaCompleto(pregunta: PreguntaSeleccionada): string {
  // Usar el id directamente, es más confiable (t1_xxx, t2_xxx, t3_xxx, t4_xxx, t5_xxx)
  if (pregunta.id.startsWith('t1_')) {
    return 'Tarea 1: Gobierno, legislación y participación ciudadana';
  }
  if (pregunta.id.startsWith('t2_')) {
    return 'Tarea 2: Derechos y deberes fundamentales';
  }
  if (pregunta.id.startsWith('t3_')) {
    return 'Tarea 3: Organización territorial de España. Geografía física y política';
  }
  if (pregunta.id.startsWith('t4_')) {
    return 'Tarea 4: Cultura e historia de España';
  }
  if (pregunta.id.startsWith('t5_')) {
    return 'Tarea 5: Sociedad española';
  }
  
  return 'Tarea desconocida';
}

/**
 * Formatea un porcentaje con 2 decimales
 */
export function formatearPorcentaje(porcentaje: number): string {
  return `${Math.round(porcentaje * 100) / 100}%`;
}

/**
 * Formatea una fecha a formato local español
 */
export function formatearFecha(fecha: Date): string {
  return new Date(fecha).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Obtiene la letra correspondiente al índice de una opción (A, B, C, D...)
 */
export function obtenerLetraOpcion(indice: number): string {
  return String.fromCharCode(65 + indice);
}

