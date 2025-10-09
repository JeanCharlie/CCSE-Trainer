'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCCSEStore } from '../../store/useCCSEStore';
import { obtenerRespuestaTexto } from '../../lib/formatters';
import { 
  CheckCircleIcon, 
  XCircleIcon,
  ArrowLeftIcon,
  CheckIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { Footer } from '../../components';

export default function RevisionPage() {
  const router = useRouter();
  const { 
    preguntasActuales, 
    pruebaEnCurso,
    cambiarRespuesta,
    finalizarPrueba,
    irAPregunta
  } = useCCSEStore();
  
  const [preguntaEditando, setPreguntaEditando] = useState<number | null>(null);
  const [mostrarModalConfirmacion, setMostrarModalConfirmacion] = useState(false);

  useEffect(() => {
    if (!pruebaEnCurso || preguntasActuales.length === 0) {
      router.push('/');
      return;
    }
  }, [pruebaEnCurso, preguntasActuales, router]);

  if (!pruebaEnCurso || preguntasActuales.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  const preguntasRespondidas = preguntasActuales.filter(p => p.respuestaUsuario !== undefined).length;
  const preguntasSinResponder = preguntasActuales.length - preguntasRespondidas;
  const todasRespondidas = preguntasSinResponder === 0;

  const handleCambiarRespuesta = (indicePregunta: number, respuesta: number | boolean) => {
    cambiarRespuesta(indicePregunta, respuesta);
  };

  const handleVolverPregunta = (indice: number) => {
    irAPregunta(indice);
    router.push('/prueba');
  };

  const handleFinalizarPrueba = () => {
    setMostrarModalConfirmacion(true);
  };

  const confirmarFinalizacion = () => {
    finalizarPrueba();
    setMostrarModalConfirmacion(false);
    router.push('/resultado');
  };

  const cancelarFinalizacion = () => {
    setMostrarModalConfirmacion(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/prueba')}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeftIcon className="w-5 h-5 mr-1" />
              Volver a la prueba
            </button>
            <h1 className="text-2xl font-bold text-gray-900">
              Revisión Final
            </h1>
            <div className="w-32"></div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Resumen */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Resumen de tu prueba
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">
                {preguntasRespondidas}
              </div>
              <div className="text-sm text-gray-600">Preguntas respondidas</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-3xl font-bold text-red-600">
                {preguntasSinResponder}
              </div>
              <div className="text-sm text-gray-600">Sin responder</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">
                {preguntasActuales.length}
              </div>
              <div className="text-sm text-gray-600">Total de preguntas</div>
            </div>
          </div>

          {!todasRespondidas && (
            <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start">
              <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-yellow-800 font-medium">
                  Tienes {preguntasSinResponder} pregunta(s) sin responder
                </p>
                <p className="text-yellow-700 text-sm mt-1">
                  Revisa tu prueba antes de finalizar. Las preguntas sin responder se contarán como incorrectas.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Lista de preguntas */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Todas tus respuestas
          </h2>
          <div className="space-y-4">
            {preguntasActuales.map((pregunta, index) => {
              const tieneRespuesta = pregunta.respuestaUsuario !== undefined;
              const estaEditando = preguntaEditando === index;

              return (
                <div
                  key={index}
                  className={`border rounded-lg p-4 ${
                    tieneRespuesta
                      ? 'border-green-200 bg-green-50'
                      : 'border-yellow-200 bg-yellow-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center flex-1">
                      {tieneRespuesta ? (
                        <CheckCircleIcon className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                      ) : (
                        <XCircleIcon className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-gray-900">
                            Pregunta {index + 1}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            pregunta.tipo === 'opcion_multiple'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-purple-100 text-purple-800'
                          }`}>
                            {pregunta.tipo === 'opcion_multiple' ? 'Opción Múltiple' : 'V/F'}
                          </span>
                        </div>
                        <p className="text-gray-700 text-sm">
                          {pregunta.pregunta}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="ml-7">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-gray-600">Tu respuesta: </span>
                        <span className={`text-sm font-semibold ${
                          tieneRespuesta ? 'text-green-700' : 'text-yellow-700'
                        }`}>
                          {obtenerRespuestaTexto(pregunta)}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setPreguntaEditando(estaEditando ? null : index)}
                          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                        >
                          {estaEditando ? 'Cerrar' : 'Cambiar respuesta'}
                        </button>
                        <button
                          onClick={() => handleVolverPregunta(index)}
                          className="text-sm text-gray-600 hover:text-gray-700 font-medium"
                        >
                          Ir a pregunta
                        </button>
                      </div>
                    </div>

                    {/* Cambiar respuesta inline */}
                    {estaEditando && (
                      <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200">
                        {pregunta.tipo === 'opcion_multiple' ? (
                          <div className="space-y-2">
                            {pregunta.opciones?.map((opcion, opcionIndex) => {
                              const estaSeleccionada = pregunta.respuestaUsuario === opcionIndex;
                              return (
                                <button
                                  key={opcionIndex}
                                  onClick={() => {
                                    handleCambiarRespuesta(index, opcionIndex);
                                    setPreguntaEditando(null);
                                  }}
                                  className={`w-full text-left p-3 border-2 rounded-lg transition-all ${
                                    estaSeleccionada
                                      ? 'border-blue-600 bg-blue-100'
                                      : 'border-gray-200 hover:border-blue-400 hover:bg-blue-50'
                                  }`}
                                >
                                  <div className="flex items-center">
                                    <div className={`w-5 h-5 border-2 rounded-full mr-3 flex items-center justify-center ${
                                      estaSeleccionada
                                        ? 'border-blue-600 bg-blue-600'
                                        : 'border-gray-300'
                                    }`}>
                                      {estaSeleccionada && (
                                        <CheckIcon className="w-3 h-3 text-white" />
                                      )}
                                    </div>
                                    <span className={`text-sm ${
                                      estaSeleccionada ? 'font-semibold text-blue-900' : 'text-gray-700'
                                    }`}>
                                      {opcion}
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <button
                              onClick={() => {
                                handleCambiarRespuesta(index, true);
                                setPreguntaEditando(null);
                              }}
                              className={`w-full p-3 border-2 rounded-lg transition-all ${
                                pregunta.respuestaUsuario === true
                                  ? 'border-green-600 bg-green-100'
                                  : 'border-gray-200 hover:border-green-400 hover:bg-green-50'
                              }`}
                            >
                              <div className="flex items-center justify-center">
                                <CheckIcon className="w-5 h-5 text-green-600 mr-2" />
                                <span className={`text-sm ${
                                  pregunta.respuestaUsuario === true
                                    ? 'font-semibold text-green-900'
                                    : 'text-gray-700'
                                }`}>
                                  Verdadero
                                </span>
                              </div>
                            </button>
                            <button
                              onClick={() => {
                                handleCambiarRespuesta(index, false);
                                setPreguntaEditando(null);
                              }}
                              className={`w-full p-3 border-2 rounded-lg transition-all ${
                                pregunta.respuestaUsuario === false
                                  ? 'border-red-600 bg-red-100'
                                  : 'border-gray-200 hover:border-red-400 hover:bg-red-50'
                              }`}
                            >
                              <div className="flex items-center justify-center">
                                <XCircleIcon className="w-5 h-5 text-red-600 mr-2" />
                                <span className={`text-sm ${
                                  pregunta.respuestaUsuario === false
                                    ? 'font-semibold text-red-900'
                                    : 'text-gray-700'
                                }`}>
                                  Falso
                                </span>
                              </div>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => router.push('/prueba')}
            className="inline-flex items-center justify-center px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            <ArrowLeftIcon className="w-5 h-5 mr-2" />
            Volver a la prueba
          </button>
          <button
            onClick={handleFinalizarPrueba}
            className={`inline-flex items-center justify-center px-8 py-3 font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              todasRespondidas
                ? 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500'
                : 'bg-yellow-600 text-white hover:bg-yellow-700 focus:ring-yellow-500'
            }`}
          >
            <CheckCircleIcon className="w-5 h-5 mr-2" />
            Finalizar Prueba
          </button>
        </div>

        {/* Información */}
        <div className="text-center mt-6 text-sm text-gray-500">
          <p>Revisa todas tus respuestas antes de finalizar</p>
          <p className="mt-1">Una vez finalizada la prueba, no podrás cambiar tus respuestas</p>
        </div>

        {/* Footer legal */}
        <Footer className="mt-8" />
      </div>

      {/* Modal de confirmación */}
      {mostrarModalConfirmacion && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 transform transition-all">
            <div className="text-center">
              {/* Icono */}
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-yellow-100 mb-4">
                <ExclamationTriangleIcon className="h-10 w-10 text-yellow-600" />
              </div>

              {/* Título */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                ¿Finalizar la prueba?
              </h3>

              {/* Mensaje */}
              <div className="mb-6">
                {!todasRespondidas ? (
                  <div className="space-y-2">
                    <p className="text-gray-600">
                      Tienes <span className="font-bold text-red-600">{preguntasSinResponder} pregunta(s) sin responder</span>
                    </p>
                    <p className="text-sm text-gray-500">
                      Las preguntas sin responder se contarán como incorrectas.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-gray-600">
                      Has respondido todas las preguntas.
                    </p>
                    <p className="text-sm text-gray-500">
                      Una vez finalizada, no podrás cambiar tus respuestas.
                    </p>
                  </div>
                )}
              </div>

              {/* Botones */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={cancelarFinalizacion}
                  className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmarFinalizacion}
                  className={`flex-1 px-6 py-3 font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all ${
                    todasRespondidas
                      ? 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500'
                      : 'bg-yellow-600 text-white hover:bg-yellow-700 focus:ring-yellow-500'
                  }`}
                >
                  Sí, finalizar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

