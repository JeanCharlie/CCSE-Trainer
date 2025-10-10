'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCCSEStore } from '../store/useCCSEStore';
import { generarPruebaAleatoria, obtenerInformacionTareas } from '../utils/questionUtils';
import { generarPDFPrueba } from '../utils/pdfGenerator';
import { PlayIcon, ChartBarIcon, AcademicCapIcon, DocumentArrowDownIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import { Footer } from '../components';

export default function Home() {
  const router = useRouter();
  const { estadisticas, iniciarPrueba } = useCCSEStore();
  const [isLoading, setIsLoading] = useState(false);
  const infoTareas = obtenerInformacionTareas();

  const handleIniciarPrueba = () => {
    console.log('Iniciando prueba...');
    setIsLoading(true);
    setTimeout(() => {
      try {
        console.log('Generando preguntas...');
        const preguntas = generarPruebaAleatoria();
        console.log('Preguntas generadas:', preguntas.length);
        console.log('Primera pregunta:', preguntas[0]);
        
        iniciarPrueba(preguntas);
        console.log('Prueba iniciada en el store');
        
        router.push('/prueba');
      } catch (error) {
        console.error('Error al generar prueba:', error);
        setIsLoading(false);
      }
    }, 500);
  };

  const handleGenerarPDF = () => {
    console.log('Generando PDF...');
    try {
      const preguntas = generarPruebaAleatoria();
      generarPDFPrueba(preguntas);
    } catch (error) {
      console.error('Error al generar PDF:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            CCSE Trainer
          </h1>
          <p className="text-lg text-gray-600">
            Preparación para la prueba CCSE 2025
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Conocimientos Constitucionales y Socioculturales de España
          </p>
        </div>

        {/* Información de la prueba */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Información de la Prueba de Práctica
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">25</div>
              <div className="text-sm text-gray-600">Preguntas totales</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">45</div>
              <div className="text-sm text-gray-600">Minutos máximo</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">15</div>
              <div className="text-sm text-gray-600">Aciertos mínimos</div>
            </div>
          </div>
        </div>

        {/* Distribución de tareas */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Distribución por Tareas
          </h2>
          <div className="space-y-4">
            {Object.entries(infoTareas).map(([key, tarea]) => (
              <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{tarea.nombre}</h3>
                  <p className="text-sm text-gray-600">
                    {tarea.preguntasEnPrueba} de {tarea.totalPreguntas} preguntas
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-blue-600">
                    {tarea.preguntasEnPrueba}
                  </div>
                  <div className="text-xs text-gray-500">
                    {Math.round((tarea.preguntasEnPrueba / 25) * 100)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Estadísticas */}
        {estadisticas.pruebasCompletadas > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <ChartBarIcon className="w-6 h-6 mr-2" />
              Tus Estadísticas
            </h2>
            <div className="grid md:grid-cols-4 gap-4 mb-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {estadisticas.pruebasCompletadas}
                </div>
                <div className="text-sm text-gray-600">Pruebas completadas</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {estadisticas.ultimaPrueba?.respuestasCorrectas || 0}
                </div>
                <div className="text-sm text-gray-600">Preguntas acertadas</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">
                  {estadisticas.mejorPuntuacion}%
                </div>
                <div className="text-sm text-gray-600">Mejor puntuación</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {Math.floor(estadisticas.tiempoPromedio / 60000)}:{((estadisticas.tiempoPromedio % 60000) / 1000).toString().padStart(2, '0')}
                </div>
                <div className="text-sm text-gray-600">Tiempo promedio</div>
              </div>
            </div>
            {estadisticas.ultimaPrueba && (
              <div className="text-center pt-4 border-t border-gray-200">
                <button
                  onClick={() => router.push('/resultado')}
                  className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all"
                >
                  <ChartBarIcon className="w-5 h-5 mr-2" />
                  Ver resultados de la última prueba
                </button>
              </div>
            )}
          </div>
        )}

        {/* Modos de práctica */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Elige tu modo de práctica
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Modo Examen */}
            <div className="border-2 border-blue-200 rounded-xl p-6 hover:border-blue-400 transition-all hover:shadow-lg">
              <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-3">
                  <PlayIcon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  🎯 Modo Práctica de Examen
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Simula un examen de práctica de 25 preguntas con tiempo límite de 45 minutos
                </p>
              </div>
              <button
                onClick={handleIniciarPrueba}
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Preparando...
                  </>
                ) : (
                  <>
                    <PlayIcon className="w-5 h-5 mr-2" />
                    Iniciar Práctica
                  </>
                )}
              </button>
            </div>

            {/* Modo Estudio */}
            <div className="border-2 border-purple-200 rounded-xl p-6 hover:border-purple-400 transition-all hover:shadow-lg">
              <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-3">
                  <AcademicCapIcon className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  🃏 Modo Estudio
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Estudia con tarjetas de memoria sin opciones visibles. Ideal para fortalecer tu conocimiento
                </p>
              </div>
              <button
                onClick={() => router.push('/estudio')}
                className="w-full inline-flex items-center justify-center px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-200"
              >
                <AcademicCapIcon className="w-5 h-5 mr-2" />
                Estudiar con Tarjetas
              </button>
            </div>

            {/* Banco de Preguntas */}
            <div className="border-2 border-indigo-200 rounded-xl p-6 hover:border-indigo-400 transition-all hover:shadow-lg">
              <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-3">
                  <BookOpenIcon className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  📚 Banco de Preguntas
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Explora todas las preguntas organizadas por tarea. Revisa y aprende a tu ritmo
                </p>
              </div>
              <button
                onClick={() => router.push('/banco')}
                className="w-full inline-flex items-center justify-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-200"
              >
                <BookOpenIcon className="w-5 h-5 mr-2" />
                Ver Todas las Preguntas
              </button>
            </div>
          </div>
        </div>

        {/* Generar PDF */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4 text-center">
            📄 Generar Prueba de Práctica en PDF
          </h2>
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Descarga una prueba de práctica en formato PDF para estudiar offline
            </p>
            <button
              onClick={handleGenerarPDF}
              className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200"
            >
              <DocumentArrowDownIcon className="w-5 h-5 mr-2" />
              Generar y Descargar PDF
            </button>
            <p className="text-sm text-gray-500 mt-2">
              Se generará automáticamente una prueba de práctica con 25 preguntas
            </p>
            <p className="text-xs text-orange-600 mt-2 font-medium">
              ⚠️ PDF de práctica no oficial - Solo con fines educativos
            </p>
          </div>
        </div>

        {/* Información adicional */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Esta aplicación te ayuda a prepararte para la prueba CCSE 2025</p>
          <p className="mt-2">
            Preguntas de práctica seleccionadas aleatoriamente para tu preparación
          </p>
        </div>

        {/* Footer legal */}
        <Footer className="mt-8" />
      </div>
    </div>
  );
} 