export interface Pregunta {
  id: string;
  code_range: string;
  tipo: 'opcion_multiple' | 'verdadero_falso';
  pregunta: string;
  opciones?: string[];
  respuestaCorrecta: number | boolean;
  explicacion?: string;
}

export interface Tarea {
  nombre: string;
  preguntas: Pregunta[];
}

export interface DatosCCSE {
  tarea1: Tarea;
  tarea2: Tarea;
  tarea3: Tarea;
  tarea4: Tarea;
  tarea5: Tarea;
}

export interface PreguntaSeleccionada extends Pregunta {
  respuestaUsuario?: number | boolean;
  esCorrecta?: boolean;
}

export interface ResultadoPrueba {
  totalPreguntas: number;
  respuestasCorrectas: number;
  porcentajeAcierto: number;
  tiempoEmpleado: number;
  fecha: Date;
  preguntas: PreguntaSeleccionada[];
}

export interface Estadisticas {
  pruebasCompletadas: number;
  promedioAcierto: number;
  mejorPuntuacion: number;
  tiempoPromedio: number;
  ultimaPrueba?: ResultadoPrueba;
} 