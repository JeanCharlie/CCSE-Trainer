'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCCSEStore } from '../../store/useCCSEStore';
import { formatearTiempo } from '../../utils/questionUtils';
import { 
  ArrowLeftIcon, 
  ClockIcon, 
  CheckIcon, 
  XMarkIcon, 
  ChevronLeftIcon, 
  ChevronRightIcon,
  DocumentCheckIcon 
} from '@heroicons/react/24/outline';
import { Footer } from '../../components';

export default function PruebaPage() {
  const router = useRouter();
  const { 
    preguntasActuales, 
    preguntaActual, 
    pruebaEnCurso, 
    responderPregunta,
    anteriorPregunta,
    siguientePregunta
  } = useCCSEStore();
  
  const [tiempoRestante, setTiempoRestante] = useState(45 * 60 * 1000); // 45 minutos

  useEffect(() => {
    if (!pruebaEnCurso || preguntasActuales.length === 0) {
      router.push('/');
      return;
    }

    const interval = setInterval(() => {
      setTiempoRestante(prev => {
        const nuevo = prev - 1000;
        if (nuevo <= 0) {
          // Tiempo agotado, ir a revisión
          router.push('/revision');
          return 0;
        }
        return nuevo;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [pruebaEnCurso, preguntasActuales, router]);

  const handleResponder = (respuesta: number | boolean) => {
    responderPregunta(respuesta);
  };

  const handleSiguiente = () => {
    siguientePregunta();
  };

  const handleAnterior = () => {
    anteriorPregunta();
  };

  const handleIrARevision = () => {
    router.push('/revision');
  };

  const esUltimaPregunta = preguntaActual === preguntasActuales.length - 1;
  const esPrimeraPregunta = preguntaActual === 0;

  if (!pruebaEnCurso || preguntasActuales.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando prueba...</p>
        </div>
      </div>
    );
  }

  const pregunta = preguntasActuales[preguntaActual];
  const progreso = ((preguntaActual + 1) / preguntasActuales.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header con progreso y tiempo */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => router.push('/')}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeftIcon className="w-5 h-5 mr-1" />
              Volver
            </button>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-600">
                <ClockIcon className="w-4 h-4 mr-1" />
                {formatearTiempo(tiempoRestante)}
              </div>
              <button
                onClick={handleIrARevision}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm flex items-center"
              >
                <DocumentCheckIcon className="w-4 h-4 mr-1" />
                Revisar y Finalizar
              </button>
            </div>
          </div>
          
          {/* Barra de progreso */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progreso}%` }}
            ></div>
          </div>
          <div className="text-center text-sm text-gray-600 mt-2">
            Pregunta {preguntaActual + 1} de {preguntasActuales.length}
          </div>
        </div>
      </div>

      {/* Contenido de la pregunta */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            {/* Tipo de pregunta */}
            <div className="mb-4">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                pregunta.tipo === 'opcion_multiple' 
                  ? 'bg-blue-100 text-blue-800' 
                  : 'bg-green-100 text-green-800'
              }`}>
                {pregunta.tipo === 'opcion_multiple' ? 'Opción Múltiple' : 'Verdadero/Falso'}
              </span>
            </div>

            {/* Pregunta */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {pregunta.pregunta}
              </h2>
            </div>

            {/* Opciones según el tipo */}
            {pregunta.tipo === 'opcion_multiple' ? (
              <div className="space-y-4">
                {pregunta.opciones?.map((opcion, index) => {
                  const estaSeleccionada = pregunta.respuestaUsuario === index;
                  return (
                    <button
                      key={index}
                      onClick={() => handleResponder(index)}
                      className={`w-full text-left p-4 border-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        estaSeleccionada
                          ? 'border-blue-600 bg-blue-100'
                          : 'border-gray-200 hover:border-blue-500 hover:bg-blue-50'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className={`w-6 h-6 border-2 rounded-full mr-3 flex items-center justify-center ${
                          estaSeleccionada
                            ? 'border-blue-600 bg-blue-600'
                            : 'border-gray-300'
                        }`}>
                          {estaSeleccionada ? (
                            <CheckIcon className="w-4 h-4 text-white" />
                          ) : (
                            <span className="text-sm font-medium text-gray-600">
                              {String.fromCharCode(65 + index)}
                            </span>
                          )}
                        </div>
                        <span className={`${estaSeleccionada ? 'font-semibold text-blue-900' : 'text-gray-900'}`}>
                          {opcion}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-4">
                <button
                  onClick={() => handleResponder(true)}
                  className={`w-full p-6 border-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
                    pregunta.respuestaUsuario === true
                      ? 'border-green-600 bg-green-100'
                      : 'border-gray-200 hover:border-green-500 hover:bg-green-50'
                  }`}
                >
                  <div className="flex items-center justify-center">
                    <CheckIcon className={`w-8 h-8 mr-3 ${
                      pregunta.respuestaUsuario === true ? 'text-green-700' : 'text-green-600'
                    }`} />
                    <span className={`text-lg ${
                      pregunta.respuestaUsuario === true ? 'font-bold text-green-900' : 'font-medium text-gray-900'
                    }`}>
                      Verdadero
                    </span>
                  </div>
                </button>
                
                <button
                  onClick={() => handleResponder(false)}
                  className={`w-full p-6 border-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 ${
                    pregunta.respuestaUsuario === false
                      ? 'border-red-600 bg-red-100'
                      : 'border-gray-200 hover:border-red-500 hover:bg-red-50'
                  }`}
                >
                  <div className="flex items-center justify-center">
                    <XMarkIcon className={`w-8 h-8 mr-3 ${
                      pregunta.respuestaUsuario === false ? 'text-red-700' : 'text-red-600'
                    }`} />
                    <span className={`text-lg ${
                      pregunta.respuestaUsuario === false ? 'font-bold text-red-900' : 'font-medium text-gray-900'
                    }`}>
                      Falso
                    </span>
                  </div>
                </button>
              </div>
            )}

            {/* Navegación */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={handleAnterior}
                disabled={esPrimeraPregunta}
                className={`flex items-center px-4 py-2 rounded-lg transition-all ${
                  esPrimeraPregunta
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-blue-600 hover:bg-blue-50'
                }`}
              >
                <ChevronLeftIcon className="w-5 h-5 mr-1" />
                Anterior
              </button>
              
              <div className="text-sm text-gray-500">
                {pregunta.respuestaUsuario !== undefined ? (
                  <span className="text-green-600 font-medium">✓ Respondida</span>
                ) : (
                  <span className="text-gray-400">Sin responder</span>
                )}
              </div>

              {esUltimaPregunta ? (
                <button
                  onClick={handleIrARevision}
                  className="flex items-center px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                >
                  Revisar y Finalizar
                  <DocumentCheckIcon className="w-5 h-5 ml-1" />
                </button>
              ) : (
                <button
                  onClick={handleSiguiente}
                  className="flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  Siguiente
                  <ChevronRightIcon className="w-5 h-5 ml-1" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Footer legal */}
        <Footer />
      </div>
    </div>
  );
} 