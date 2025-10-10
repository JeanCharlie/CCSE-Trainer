'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCCSEStore } from '../../store/useCCSEStore';
import { formatearTiempo, obtenerColorAcierto } from '../../utils/questionUtils';
import { obtenerRespuestaTexto, obtenerRespuestaCorrectaTexto } from '../../lib/formatters';
import { PreguntaSeleccionada, ResultadoPrueba } from '../../types';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  TrophyIcon,
  ArrowLeftIcon,
  PlayIcon
} from '@heroicons/react/24/outline';
import { Footer } from '../../components';

export default function ResultadoPage() {
  const router = useRouter();
  const { estadisticas, reiniciarPrueba } = useCCSEStore();
  const [ultimoResultado, setUltimoResultado] = useState<ResultadoPrueba | null>(null);
  const [filtro, setFiltro] = useState<'todas' | 'correctas' | 'incorrectas'>('todas');

  useEffect(() => {
    if (!estadisticas.ultimaPrueba) {
      router.push('/');
      return;
    }
    setUltimoResultado(estadisticas.ultimaPrueba);
  }, [estadisticas.ultimaPrueba, router]);

  const handleNuevaPrueba = () => {
    reiniciarPrueba();
    router.push('/');
  };

  if (!ultimoResultado) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando resultados...</p>
        </div>
      </div>
    );
  }

  const esAprobado = ultimoResultado.respuestasCorrectas >= 15;
  const colorAcierto = obtenerColorAcierto(ultimoResultado.porcentajeAcierto);

  // Filtrar preguntas según el filtro seleccionado
  const preguntasFiltradas = ultimoResultado.preguntas.filter(pregunta => {
    if (filtro === 'correctas') return pregunta.esCorrecta;
    if (filtro === 'incorrectas') return !pregunta.esCorrecta;
    return true; // 'todas'
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 px-2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Resultados de tu Práctica
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Resultados de práctica - No es un resultado oficial
          </p>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 mt-2">
            {new Date(ultimoResultado.fecha).toLocaleDateString('es-ES', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>

        {/* Resumen principal */}
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8 mb-6 sm:mb-8">
          <div className="text-center mb-6">
            <div className={`inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full mb-4 ${
              esAprobado ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {esAprobado ? (
                <TrophyIcon className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
              ) : (
                <XCircleIcon className="w-8 h-8 sm:w-10 sm:h-10 text-red-600" />
              )}
            </div>
            <h2 className={`text-2xl sm:text-3xl font-bold ${colorAcierto} mb-2`}>
              {ultimoResultado.porcentajeAcierto}%
            </h2>
            <p className={`text-lg sm:text-xl font-semibold ${esAprobado ? 'text-green-600' : 'text-red-600'}`}>
              {esAprobado ? '¡Excelente Práctica!' : 'Sigue Practicando'}
            </p>
            <p className="text-xs text-gray-500 mt-1 px-4">
              (En la prueba oficial: {esAprobado ? 'aprobarías' : 'necesitarías más estudio'})
            </p>
            <p className="text-sm sm:text-base text-gray-600 mt-2">
              {ultimoResultado.respuestasCorrectas} de {ultimoResultado.totalPreguntas} preguntas correctas
            </p>
          </div>

          {/* Estadísticas detalladas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            <div className="text-center p-3 sm:p-4 bg-blue-50 rounded-lg">
              <div className="text-xl sm:text-2xl font-bold text-blue-600">
                {ultimoResultado.respuestasCorrectas}
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Aciertos</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-red-50 rounded-lg">
              <div className="text-xl sm:text-2xl font-bold text-red-600">
                {ultimoResultado.totalPreguntas - ultimoResultado.respuestasCorrectas}
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Errores</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-green-50 rounded-lg">
              <div className="text-xl sm:text-2xl font-bold text-green-600">
                {ultimoResultado.totalPreguntas}
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Total</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-purple-50 rounded-lg">
              <div className="text-xl sm:text-2xl font-bold text-purple-600">
                {formatearTiempo(ultimoResultado.tiempoEmpleado)}
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Tiempo</div>
            </div>
          </div>
        </div>

        {/* Información de aprobación */}
        {esAprobado ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row items-center justify-center mb-3 gap-2">
              <CheckCircleIcon className="w-8 h-8 text-green-600" />
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-green-900 text-center">
                ¡Excelente! Estás listo para el examen oficial
              </h3>
            </div>
            <p className="text-center text-green-800 text-sm sm:text-base px-2">
              Has superado el mínimo de 15 respuestas correctas (60%) en esta práctica.
            </p>
            <p className="text-center text-green-700 text-sm mt-2 px-2">
              Con este rendimiento, tendrías buenas posibilidades en el examen oficial.
            </p>
            <p className="text-center text-xs text-gray-600 mt-2 px-2">
              Recuerda: Esto es solo práctica. El examen oficial lo realiza el Instituto Cervantes.
            </p>
          </div>
        ) : (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row items-center justify-center mb-3 gap-2">
              <XCircleIcon className="w-8 h-8 text-red-600" />
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-red-900 text-center">
                Necesitas seguir practicando
              </h3>
            </div>
            <p className="text-center text-red-800 text-sm sm:text-base px-2">
              En el examen oficial necesitas al menos 15 respuestas correctas de 25 (60%).
            </p>
            <p className="text-center text-red-700 text-sm mt-2 px-2">
              Te faltaron {15 - ultimoResultado.respuestasCorrectas} respuesta(s) correcta(s) en esta práctica. ¡Sigue practicando!
            </p>
            <p className="text-center text-xs text-gray-600 mt-2 px-2">
              Recuerda: Esto es solo práctica. Tienes tiempo para mejorar antes del examen oficial.
            </p>
          </div>
        )}

        {/* Resumen por tipo de pregunta */}
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
            Análisis de Respuestas
          </h3>
          <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            <div className="text-center p-3 sm:p-4 bg-green-50 rounded-lg border border-green-200">
              <CheckCircleIcon className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 mx-auto mb-2" />
              <div className="text-xl sm:text-2xl font-bold text-green-600">
                {ultimoResultado.respuestasCorrectas}
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Correctas</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-red-50 rounded-lg border border-red-200">
              <XCircleIcon className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 mx-auto mb-2" />
              <div className="text-xl sm:text-2xl font-bold text-red-600">
                {ultimoResultado.totalPreguntas - ultimoResultado.respuestasCorrectas}
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Incorrectas</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
              <TrophyIcon className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-xl sm:text-2xl font-bold text-blue-600">
                {ultimoResultado.porcentajeAcierto}%
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Porcentaje</div>
            </div>
          </div>
        </div>

        {/* Detalle de respuestas */}
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8 mb-6 sm:mb-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4">
            Revisión Detallada de Respuestas
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
            Revisa cada pregunta para entender qué hiciste bien y qué puedes mejorar.
          </p>

          {/* Tabs para filtrar */}
          <div className="grid grid-cols-3 sm:flex gap-2 mb-6">
            <button 
              onClick={() => setFiltro('todas')}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium text-sm sm:text-base transition-all ${
                filtro === 'todas'
                  ? 'bg-blue-600 text-white border-2 border-blue-600 shadow-md'
                  : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200'
              }`}
            >
              <span className="hidden sm:inline">Todas ({ultimoResultado.totalPreguntas})</span>
              <span className="sm:hidden">Todas</span>
            </button>
            <button 
              onClick={() => setFiltro('correctas')}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium text-sm sm:text-base transition-all ${
                filtro === 'correctas'
                  ? 'bg-green-600 text-white border-2 border-green-600 shadow-md'
                  : 'bg-green-50 text-green-700 border-2 border-green-200 hover:bg-green-100'
              }`}
            >
              <span className="hidden sm:inline">Correctas ({ultimoResultado.respuestasCorrectas})</span>
              <span className="sm:hidden">✓ {ultimoResultado.respuestasCorrectas}</span>
            </button>
            <button 
              onClick={() => setFiltro('incorrectas')}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium text-sm sm:text-base transition-all ${
                filtro === 'incorrectas'
                  ? 'bg-red-600 text-white border-2 border-red-600 shadow-md'
                  : 'bg-red-50 text-red-700 border-2 border-red-200 hover:bg-red-100'
              }`}
            >
              <span className="hidden sm:inline">Incorrectas ({ultimoResultado.totalPreguntas - ultimoResultado.respuestasCorrectas})</span>
              <span className="sm:hidden">✗ {ultimoResultado.totalPreguntas - ultimoResultado.respuestasCorrectas}</span>
            </button>
          </div>

          {preguntasFiltradas.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No hay preguntas para mostrar en esta categoría
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {preguntasFiltradas.map((pregunta: PreguntaSeleccionada) => {
                // Encontrar el índice original de la pregunta
                const indiceOriginal = ultimoResultado.preguntas.indexOf(pregunta);
                
                return (
                  <div key={indiceOriginal} className={`border-2 rounded-lg p-3 sm:p-4 md:p-5 transition-all ${
                    pregunta.esCorrecta 
                      ? 'border-green-400 bg-green-50 shadow-green-100 shadow-md' 
                      : 'border-red-400 bg-red-50 shadow-red-100 shadow-md'
                  }`}>
                    {/* Header responsive */}
                    <div className="mb-3">
                      {/* Primera línea: Icono y número de pregunta */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <div className={`rounded-full p-1 mr-2 sm:mr-3 ${
                            pregunta.esCorrecta ? 'bg-green-600' : 'bg-red-600'
                          }`}>
                            {pregunta.esCorrecta ? (
                              <CheckCircleIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                            ) : (
                              <XCircleIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                            )}
                          </div>
                          <span className="font-bold text-gray-900 text-base sm:text-lg">
                            Pregunta {indiceOriginal + 1}
                          </span>
                        </div>
                        {/* Badge de estado - Móvil compacto */}
                        <span className={`text-xs sm:text-sm font-bold px-2 sm:px-3 py-1 rounded-full whitespace-nowrap ${
                          pregunta.esCorrecta 
                            ? 'bg-green-600 text-white' 
                            : 'bg-red-600 text-white'
                        }`}>
                          <span className="hidden sm:inline">{pregunta.esCorrecta ? '✓ CORRECTA' : '✗ INCORRECTA'}</span>
                          <span className="sm:hidden">{pregunta.esCorrecta ? '✓' : '✗'}</span>
                        </span>
                      </div>
                      
                      {/* Segunda línea: Badge de tipo */}
                      <div className="ml-8 sm:ml-9">
                        <span className={`inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          pregunta.tipo === 'opcion_multiple' 
                            ? 'bg-blue-200 text-blue-900' 
                            : 'bg-purple-200 text-purple-900'
                        }`}>
                          {pregunta.tipo === 'opcion_multiple' ? 'Opción Múltiple' : 'V/F'}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-800 mb-4 font-medium text-sm sm:text-base leading-relaxed">
                      {pregunta.pregunta}
                    </p>
                    
                    <div className="space-y-2 sm:space-y-3 bg-white rounded-lg p-3 sm:p-4 border border-gray-200">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-0">
                        <span className="text-xs sm:text-sm font-semibold text-gray-700 sm:min-w-[140px]">
                          Tu respuesta:
                        </span>
                        <span className={`text-xs sm:text-sm font-bold ${
                          pregunta.esCorrecta ? 'text-green-700' : 'text-red-700'
                        }`}>
                          {pregunta.respuestaUsuario !== undefined 
                            ? obtenerRespuestaTexto(pregunta)
                            : 'Sin responder'
                          }
                        </span>
                      </div>
                      
                      {!pregunta.esCorrecta && (
                        <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-0">
                          <span className="text-xs sm:text-sm font-semibold text-gray-700 sm:min-w-[140px]">
                            Respuesta correcta:
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-green-700">
                            {obtenerRespuestaCorrectaTexto(pregunta)}
                          </span>
                        </div>
                      )}
                      
                      {pregunta.explicacion && (
                        <div className="mt-3 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                          <p className="text-sm text-blue-900">
                            <span className="font-bold">💡 Explicación:</span>
                            <br />
                            <span className="mt-1 block">{pregunta.explicacion}</span>
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col gap-3 sm:gap-4 px-4 sm:px-0">
          <button
            onClick={handleNuevaPrueba}
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200"
          >
            <PlayIcon className="w-5 h-5 mr-2" />
            Nueva Prueba
          </button>
          <button
            onClick={() => router.push('/')}
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200"
          >
            <ArrowLeftIcon className="w-5 h-5 mr-2" />
            Volver al Inicio
          </button>
        </div>

        {/* Información adicional */}
        <div className="text-center mt-6 sm:mt-8 text-xs sm:text-sm text-gray-500 px-4">
          <p>Para aprobar la prueba oficial CCSE necesitas al menos 15 aciertos de 25 preguntas (60%)</p>
          <p className="mt-2">El tiempo límite en el examen oficial es de 45 minutos</p>
          <p className="text-xs text-orange-600 mt-3 font-medium">
            ⚠️ Estos son resultados de práctica - No constituyen una calificación oficial
          </p>
        </div>

        {/* Footer legal */}
        <Footer className="mt-8" />
      </div>
    </div>
  );
} 