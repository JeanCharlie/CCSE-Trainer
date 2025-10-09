/**
 * Funciones de validación
 * Centraliza toda la lógica de validación de la aplicación
 */

import { PreguntaSeleccionada } from '../types';
import { CCSE_CONFIG } from '../constants';

/**
 * Verifica si una pregunta tiene respuesta
 */
export function tieneRespuesta(pregunta: PreguntaSeleccionada): boolean {
  return pregunta.respuestaUsuario !== undefined;
}

/**
 * Verifica si una respuesta es correcta
 */
export function esRespuestaCorrecta(pregunta: PreguntaSeleccionada): boolean {
  if (!tieneRespuesta(pregunta)) return false;
  
  if (pregunta.tipo === 'opcion_multiple') {
    return pregunta.respuestaUsuario === pregunta.respuestaCorrecta;
  } else if (pregunta.tipo === 'verdadero_falso') {
    return pregunta.respuestaUsuario === pregunta.respuestaCorrecta;
  }
  
  return false;
}

/**
 * Verifica si una prueba está aprobada
 */
export function esAprobado(respuestasCorrectas: number): boolean {
  return respuestasCorrectas >= CCSE_CONFIG.ACIERTOS_MINIMOS;
}

/**
 * Calcula el porcentaje de acierto
 */
export function calcularPorcentaje(correctas: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correctas / total) * 100 * 100) / 100;
}

/**
 * Cuenta las preguntas respondidas en un array
 */
export function contarPreguntasRespondidas(preguntas: PreguntaSeleccionada[]): number {
  return preguntas.filter(tieneRespuesta).length;
}

/**
 * Cuenta las preguntas sin responder en un array
 */
export function contarPreguntasSinResponder(preguntas: PreguntaSeleccionada[]): number {
  return preguntas.filter(p => !tieneRespuesta(p)).length;
}

/**
 * Verifica si todas las preguntas están respondidas
 */
export function todasRespondidas(preguntas: PreguntaSeleccionada[]): boolean {
  return preguntas.every(tieneRespuesta);
}

/**
 * Cuenta las respuestas correctas en un array de preguntas
 */
export function contarRespuestasCorrectas(preguntas: PreguntaSeleccionada[]): number {
  return preguntas.filter(esRespuestaCorrecta).length;
}

/**
 * Filtra preguntas por estado de corrección
 */
export function filtrarPorEstado(
  preguntas: PreguntaSeleccionada[],
  filtro: 'todas' | 'correctas' | 'incorrectas'
): PreguntaSeleccionada[] {
  if (filtro === 'correctas') {
    return preguntas.filter(p => p.esCorrecta === true);
  }
  if (filtro === 'incorrectas') {
    return preguntas.filter(p => p.esCorrecta === false || !tieneRespuesta(p));
  }
  return preguntas;
}

