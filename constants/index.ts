/**
 * Constantes de la aplicación CCSE
 * Centraliza todos los valores constantes usados en la aplicación
 */

// Configuración de la prueba CCSE
export const CCSE_CONFIG = {
  TOTAL_PREGUNTAS: 25,
  TIEMPO_LIMITE_MINUTOS: 45,
  TIEMPO_LIMITE_MS: 45 * 60 * 1000, // 45 minutos en milisegundos
  ACIERTOS_MINIMOS: 15,
  PORCENTAJE_APROBACION: 60,
} as const;

// Distribución de preguntas por tarea
export const DISTRIBUCION_PREGUNTAS = {
  TAREA_1: 10,
  TAREA_2: 3,
  TAREA_3: 2,
  TAREA_4: 3,
  TAREA_5: 7,
} as const;

// Nombres de las tareas
export const NOMBRES_TAREAS = {
  TAREA_1: 'Tarea 1: Gobierno, legislación y participación ciudadana',
  TAREA_2: 'Tarea 2: Derechos y deberes fundamentales',
  TAREA_3: 'Tarea 3: Organización territorial de España. Geografía física y política',
  TAREA_4: 'Tarea 4: Cultura e historia de España',
  TAREA_5: 'Tarea 5: Sociedad española',
} as const;

// Tipos de preguntas
export const TIPOS_PREGUNTA = {
  OPCION_MULTIPLE: 'opcion_multiple',
  VERDADERO_FALSO: 'verdadero_falso',
} as const;

// Colores del tema
export const THEME_COLORS = {
  PRIMARY: 'blue',
  SUCCESS: 'green',
  ERROR: 'red',
  WARNING: 'yellow',
  INFO: 'purple',
} as const;

// Rutas de la aplicación
export const ROUTES = {
  HOME: '/',
  PRUEBA: '/prueba',
  ESTUDIO: '/estudio',
  REVISION: '/revision',
  RESULTADO: '/resultado',
  BANCO: '/banco',
} as const;

// Mensajes de la aplicación
export const MENSAJES = {
  APROBADO: '¡APROBADO!',
  NO_APROBADO: 'NO APROBADO',
  FELICITACIONES: '¡Felicitaciones! Has aprobado la prueba CCSE',
  NO_ALCANZADO: 'No has alcanzado la puntuación mínima',
  SIN_RESPONDER: 'Sin responder',
  RESPONDIDA: '✓ Respondida',
  CORRECTA: '✓ CORRECTA',
  INCORRECTA: '✗ INCORRECTA',
} as const;

// Configuración de almacenamiento
export const STORAGE = {
  KEY: 'ccse-storage',
} as const;

// Metadatos de la aplicación
export const APP_METADATA = {
  TITLE: 'CCSE Trainer',
  DESCRIPTION: 'Aplicación para practicar y prepararte para la prueba de Conocimientos Constitucionales y Socioculturales de España',
  SHORT_TITLE: 'CCSE Trainer',
  KEYWORDS: 'CCSE, España, Conocimientos Constitucionales, Socioculturales, Práctica, Examen, 2025, Trainer, Preparación',
  AUTHOR: 'CCSE Trainer',
  THEME_COLOR: '#3b82f6',
} as const;

