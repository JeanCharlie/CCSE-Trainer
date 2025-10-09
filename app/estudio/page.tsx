'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { obtenerPreguntaAleatoria, obtenerTodasLasPreguntas } from '../../utils/questionUtils';
import { PreguntaSeleccionada } from '../../types';
import { obtenerRespuestaCorrectaTexto, obtenerNombreTarea } from '../../lib/formatters';
import { 
  ArrowLeftIcon, 
  ArrowPathIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline';
import { Footer } from '../../components';

export default function EstudioPage() {
  const router = useRouter();
  const [preguntaActual, setPreguntaActual] = useState<PreguntaSeleccionada>(obtenerPreguntaAleatoria());
  const [volteada, setVolteada] = useState(false);
  const [tarjetasVistas, setTarjetasVistas] = useState(1);
  const totalPreguntas = obtenerTodasLasPreguntas().length;

  const handleNuevaPregunta = () => {
    setPreguntaActual(obtenerPreguntaAleatoria());
    setVolteada(false);
    setTarjetasVistas(prev => prev + 1);
  };

  const handleVoltear = () => {
    setVolteada(!volteada);
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeftIcon className="w-5 h-5 mr-1" />
              Volver al inicio
            </button>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900">🃏 Modo Estudio</h1>
              <p className="text-sm text-gray-600">Tarjetas de memoria</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">
                Tarjetas vistas: <span className="font-bold text-purple-600">{tarjetasVistas}</span>
              </div>
              <div className="text-xs text-gray-500">
                Total: {totalPreguntas}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Instrucciones */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-center">
            <p className="text-blue-800">
              <LightBulbIcon className="w-5 h-5 inline mr-2" />
              Haz clic en <strong>&quot;Voltear&quot;</strong> para ver la respuesta correcta
            </p>
          </div>

          {/* Perspectiva para el efecto 3D */}
          <div className="perspective-1000 mb-6">
            <div 
              className={`relative w-full transition-transform duration-500 transform-style-3d ${
                volteada ? 'rotate-y-180' : ''
              }`}
              style={{ 
                transformStyle: 'preserve-3d',
                minHeight: '400px'
              }}
            >
              {/* Frente de la tarjeta */}
              <div 
                className={`absolute w-full backface-hidden ${volteada ? 'pointer-events-none' : ''}`}
                style={{ 
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(0deg)'
                }}
              >
                <div className="bg-white rounded-2xl shadow-2xl p-8 border-4 border-purple-200">
                  {/* Badges superiores */}
                  <div className="flex items-center justify-between mb-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      preguntaActual.tipo === 'opcion_multiple'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {preguntaActual.tipo === 'opcion_multiple' ? 'Opción Múltiple' : 'Verdadero/Falso'}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
                      {obtenerNombreTarea(preguntaActual)}
                    </span>
                  </div>

                  {/* Pregunta */}
                  <div className="mb-8">
                    <div className="text-center mb-4">
                      <span className="text-6xl">🤔</span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 text-center leading-relaxed">
                      {preguntaActual.pregunta}
                    </h2>
                  </div>

                  {/* Botón voltear */}
                  <div className="text-center pt-6 border-t border-gray-200">
                    <button
                      onClick={handleVoltear}
                      className="inline-flex items-center px-8 py-4 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700 focus:outline-none focus:ring-4 focus:ring-purple-300 transition-all transform hover:scale-105 shadow-lg"
                    >
                      <ArrowPathIcon className="w-6 h-6 mr-2" />
                      Voltear para ver respuesta
                    </button>
                  </div>

                  {/* Botón siguiente pregunta (solo visible en el frente) */}
                  <div className="text-center mt-4">
                    <button
                      onClick={handleNuevaPregunta}
                      className="inline-flex items-center px-6 py-3 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all"
                    >
                      <ArrowPathIcon className="w-5 h-5 mr-2" />
                      Saltar esta pregunta
                    </button>
                  </div>
                </div>
              </div>

              {/* Reverso de la tarjeta */}
              <div 
                className={`absolute w-full backface-hidden ${!volteada ? 'pointer-events-none' : ''}`}
                style={{ 
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)'
                }}
              >
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-2xl p-8 border-4 border-green-300">
                  {/* Badges superiores */}
                  <div className="flex items-center justify-between mb-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      preguntaActual.tipo === 'opcion_multiple'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {preguntaActual.tipo === 'opcion_multiple' ? 'Opción Múltiple' : 'Verdadero/Falso'}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
                      {obtenerNombreTarea(preguntaActual)}
                    </span>
                  </div>

                  {/* Pregunta (repetida para contexto) */}
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 text-center">
                      {preguntaActual.pregunta}
                    </p>
                  </div>

                  <div className="border-t-2 border-green-300 my-4"></div>

                  {/* Respuesta */}
                  <div className="mb-6">
                    <div className="text-center mb-4">
                      <span className="text-6xl">✅</span>
                    </div>
                    <div className="bg-white rounded-xl p-6 border-2 border-green-400">
                      <p className="text-sm font-semibold text-gray-600 mb-2 text-center">
                        RESPUESTA CORRECTA:
                      </p>
                      <p className="text-2xl font-bold text-green-700 text-center">
                        {obtenerRespuestaCorrectaTexto(preguntaActual)}
                      </p>
                    </div>
                  </div>

                  {/* Explicación */}
                  {preguntaActual.explicacion && (
                    <div className="bg-blue-50 border-l-4 border-blue-500 rounded p-4 mb-6">
                      <p className="text-sm text-blue-900">
                        <span className="font-bold">💡 Explicación:</span>
                        <br />
                        <span className="mt-1 block">{preguntaActual.explicacion}</span>
                      </p>
                    </div>
                  )}

                  {/* Botones del reverso */}
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleVoltear}
                      className="flex-1 inline-flex items-center justify-center px-4 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all shadow-lg"
                    >
                      <ArrowPathIcon className="w-5 h-5 mr-2" />
                      Ver pregunta
                    </button>
                    <button
                      onClick={handleNuevaPregunta}
                      className="flex-1 inline-flex items-center justify-center px-4 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all shadow-lg"
                    >
                      <ArrowPathIcon className="w-5 h-5 mr-2" />
                      Siguiente
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>


          {/* Información adicional */}
          <div className="text-center mt-8 text-sm text-gray-600">
            <p>Practica sin ver las opciones para fortalecer tu memoria</p>
            <p className="mt-1">Las preguntas se seleccionan aleatoriamente de las {totalPreguntas} disponibles</p>
          </div>

          {/* Footer legal */}
          <Footer className="mt-12" />
        </div>
      </div>

      {/* Estilos CSS para el efecto 3D */}
      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}

