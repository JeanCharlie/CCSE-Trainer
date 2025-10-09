import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PreguntaSeleccionada, ResultadoPrueba, Estadisticas } from '../types';

interface CCSEState {
  // Estado de la prueba actual
  preguntasActuales: PreguntaSeleccionada[];
  preguntaActual: number;
  tiempoInicio: number | null;
  pruebaEnCurso: boolean;
  
  // Resultados y estadísticas
  resultados: ResultadoPrueba[];
  estadisticas: Estadisticas;
  
  // Acciones
  iniciarPrueba: (preguntas: PreguntaSeleccionada[]) => void;
  responderPregunta: (respuesta: number | boolean) => void;
  cambiarRespuesta: (indicePregunta: number, respuesta: number | boolean) => void;
  irAPregunta: (indice: number) => void;
  siguientePregunta: () => void;
  anteriorPregunta: () => void;
  finalizarPrueba: () => void;
  reiniciarPrueba: () => void;
  limpiarEstadisticas: () => void;
}

const calcularEstadisticas = (resultados: ResultadoPrueba[]): Estadisticas => {
  if (resultados.length === 0) {
    return {
      pruebasCompletadas: 0,
      promedioAcierto: 0,
      mejorPuntuacion: 0,
      tiempoPromedio: 0,
    };
  }

  const promedioAcierto = resultados.reduce((sum, r) => sum + r.porcentajeAcierto, 0) / resultados.length;
  const mejorPuntuacion = Math.max(...resultados.map(r => r.porcentajeAcierto));
  const tiempoPromedio = resultados.reduce((sum, r) => sum + r.tiempoEmpleado, 0) / resultados.length;

  return {
    pruebasCompletadas: resultados.length,
    promedioAcierto: Math.round(promedioAcierto * 100) / 100,
    mejorPuntuacion,
    tiempoPromedio: Math.round(tiempoPromedio),
    ultimaPrueba: resultados[resultados.length - 1],
  };
};

export const useCCSEStore = create<CCSEState>()(
  persist(
    (set, get) => ({
      // Estado inicial
      preguntasActuales: [],
      preguntaActual: 0,
      tiempoInicio: null,
      pruebaEnCurso: false,
      resultados: [],
      estadisticas: {
        pruebasCompletadas: 0,
        promedioAcierto: 0,
        mejorPuntuacion: 0,
        tiempoPromedio: 0,
      },

      // Acciones
      iniciarPrueba: (preguntas: PreguntaSeleccionada[]) => {
        console.log('Iniciando prueba con', preguntas.length, 'preguntas');
        set({
          preguntasActuales: preguntas,
          preguntaActual: 0,
          tiempoInicio: Date.now(),
          pruebaEnCurso: true,
        });
      },

      responderPregunta: (respuesta: number | boolean) => {
        const { preguntasActuales, preguntaActual } = get();
        const preguntasActualizadas = [...preguntasActuales];
        const pregunta = preguntasActualizadas[preguntaActual];

        // Solo guardamos la respuesta, NO evaluamos hasta el final
        preguntasActualizadas[preguntaActual] = {
          ...pregunta,
          respuestaUsuario: respuesta,
        };

        set({
          preguntasActuales: preguntasActualizadas,
        });
      },

      cambiarRespuesta: (indicePregunta: number, respuesta: number | boolean) => {
        const { preguntasActuales } = get();
        const preguntasActualizadas = [...preguntasActuales];
        const pregunta = preguntasActualizadas[indicePregunta];

        // Solo guardamos la respuesta, NO evaluamos hasta el final
        preguntasActualizadas[indicePregunta] = {
          ...pregunta,
          respuestaUsuario: respuesta,
        };

        set({
          preguntasActuales: preguntasActualizadas,
        });
      },

      irAPregunta: (indice: number) => {
        const { preguntasActuales } = get();
        if (indice >= 0 && indice < preguntasActuales.length) {
          set({ preguntaActual: indice });
        }
      },

      siguientePregunta: () => {
        const { preguntaActual, preguntasActuales } = get();
        if (preguntaActual < preguntasActuales.length - 1) {
          set({ preguntaActual: preguntaActual + 1 });
        }
      },

      anteriorPregunta: () => {
        const { preguntaActual } = get();
        if (preguntaActual > 0) {
          set({ preguntaActual: preguntaActual - 1 });
        }
      },

      finalizarPrueba: () => {
        const { preguntasActuales, tiempoInicio, resultados } = get();
        const tiempoEmpleado = tiempoInicio ? Date.now() - tiempoInicio : 0;
        
        // AHORA evaluamos todas las respuestas al finalizar
        const preguntasEvaluadas = preguntasActuales.map(pregunta => {
          let esCorrecta = false;
          if (pregunta.respuestaUsuario !== undefined) {
            if (pregunta.tipo === 'opcion_multiple') {
              esCorrecta = pregunta.respuestaUsuario === pregunta.respuestaCorrecta;
            } else if (pregunta.tipo === 'verdadero_falso') {
              esCorrecta = pregunta.respuestaUsuario === pregunta.respuestaCorrecta;
            }
          }
          return {
            ...pregunta,
            esCorrecta,
          };
        });

        const respuestasCorrectas = preguntasEvaluadas.filter(p => p.esCorrecta).length;
        const porcentajeAcierto = (respuestasCorrectas / preguntasEvaluadas.length) * 100;

        const nuevoResultado: ResultadoPrueba = {
          totalPreguntas: preguntasEvaluadas.length,
          respuestasCorrectas,
          porcentajeAcierto: Math.round(porcentajeAcierto * 100) / 100,
          tiempoEmpleado,
          fecha: new Date(),
          preguntas: preguntasEvaluadas,
        };

        const nuevosResultados = [...resultados, nuevoResultado];
        const nuevasEstadisticas = calcularEstadisticas(nuevosResultados);

        set({
          resultados: nuevosResultados,
          estadisticas: nuevasEstadisticas,
          pruebaEnCurso: false,
          tiempoInicio: null,
        });
      },

      reiniciarPrueba: () => {
        set({
          preguntasActuales: [],
          preguntaActual: 0,
          tiempoInicio: null,
          pruebaEnCurso: false,
        });
      },

      limpiarEstadisticas: () => {
        set({
          resultados: [],
          estadisticas: {
            pruebasCompletadas: 0,
            promedioAcierto: 0,
            mejorPuntuacion: 0,
            tiempoPromedio: 0,
          },
        });
      },
    }),
    {
      name: 'ccse-storage',
      partialize: (state) => ({
        preguntasActuales: state.preguntasActuales,
        preguntaActual: state.preguntaActual,
        tiempoInicio: state.tiempoInicio,
        pruebaEnCurso: state.pruebaEnCurso,
        resultados: state.resultados,
        estadisticas: state.estadisticas,
      }),
    }
  )
);