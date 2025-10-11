import { DatosCCSE, PreguntaSeleccionada } from '../types';
import datosCCSE from '../data/questions.json';
import { mezclarArray } from '../lib/helpers';
import { DISTRIBUCION_PREGUNTAS } from '../constants';

// Función para seleccionar preguntas aleatorias de una tarea
function seleccionarPreguntasAleatorias(
  preguntas: any[],
  cantidad: number
): PreguntaSeleccionada[] {
  const preguntasMezcladas = mezclarArray(preguntas);
  return preguntasMezcladas.slice(0, cantidad).map(p => ({
    ...p,
    respuestaUsuario: undefined,
    esCorrecta: undefined,
  }));
}

/**
 * Genera una prueba aleatoria con la distribución oficial de preguntas
 */
export function generarPruebaAleatoria(): PreguntaSeleccionada[] {
  const datos = datosCCSE as DatosCCSE;
  
  // Seleccionar preguntas según la distribución oficial definida en constantes
  const preguntasTarea1 = seleccionarPreguntasAleatorias(
    datos.tarea1.preguntas, 
    DISTRIBUCION_PREGUNTAS.TAREA_1
  );
  const preguntasTarea2 = seleccionarPreguntasAleatorias(
    datos.tarea2.preguntas, 
    DISTRIBUCION_PREGUNTAS.TAREA_2
  );
  const preguntasTarea3 = seleccionarPreguntasAleatorias(
    datos.tarea3.preguntas, 
    DISTRIBUCION_PREGUNTAS.TAREA_3
  );
  const preguntasTarea4 = seleccionarPreguntasAleatorias(
    datos.tarea4.preguntas, 
    DISTRIBUCION_PREGUNTAS.TAREA_4
  );
  const preguntasTarea5 = seleccionarPreguntasAleatorias(
    datos.tarea5.preguntas, 
    DISTRIBUCION_PREGUNTAS.TAREA_5
  );
  
  // Combinar todas las preguntas en orden (Tarea 1, 2, 3, 4, 5)
  return [...preguntasTarea1, ...preguntasTarea2, ...preguntasTarea3, ...preguntasTarea4, ...preguntasTarea5];
}

/**
 * Obtiene información sobre las tareas y su distribución
 */
export function obtenerInformacionTareas() {
  const datos = datosCCSE as DatosCCSE;
  return {
    tarea1: {
      nombre: datos.tarea1.nombre,
      totalPreguntas: datos.tarea1.preguntas.length,
      preguntasEnPrueba: DISTRIBUCION_PREGUNTAS.TAREA_1,
    },
    tarea2: {
      nombre: datos.tarea2.nombre,
      totalPreguntas: datos.tarea2.preguntas.length,
      preguntasEnPrueba: DISTRIBUCION_PREGUNTAS.TAREA_2,
    },
    tarea3: {
      nombre: datos.tarea3.nombre,
      totalPreguntas: datos.tarea3.preguntas.length,
      preguntasEnPrueba: DISTRIBUCION_PREGUNTAS.TAREA_3,
    },
    tarea4: {
      nombre: datos.tarea4.nombre,
      totalPreguntas: datos.tarea4.preguntas.length,
      preguntasEnPrueba: DISTRIBUCION_PREGUNTAS.TAREA_4,
    },
    tarea5: {
      nombre: datos.tarea5.nombre,
      totalPreguntas: datos.tarea5.preguntas.length,
      preguntasEnPrueba: DISTRIBUCION_PREGUNTAS.TAREA_5,
    },
  };
}

/**
 * @deprecated Usa formatearTiempo de lib/formatters.ts
 */
export { formatearTiempo } from '../lib/formatters';

/**
 * @deprecated Usa obtenerColorAcierto de lib/formatters.ts
 */
export { obtenerColorAcierto } from '../lib/formatters';

/**
 * Obtiene todas las preguntas de todas las tareas
 */
export function obtenerTodasLasPreguntas(): PreguntaSeleccionada[] {
  const datos = datosCCSE as DatosCCSE;
  const todasLasPreguntas = [
    ...datos.tarea1.preguntas,
    ...datos.tarea2.preguntas,
    ...datos.tarea3.preguntas,
    ...datos.tarea4.preguntas,
    ...datos.tarea5.preguntas
  ];
  return todasLasPreguntas.map(p => ({
    ...p,
    respuestaUsuario: undefined,
    esCorrecta: undefined,
  }));
}

/**
 * Obtiene una pregunta aleatoria de todas las tareas disponibles
 */
export function obtenerPreguntaAleatoria(): PreguntaSeleccionada {
  const todasLasPreguntas = obtenerTodasLasPreguntas();
  const indiceAleatorio = Math.floor(Math.random() * todasLasPreguntas.length);
  return todasLasPreguntas[indiceAleatorio];
} 