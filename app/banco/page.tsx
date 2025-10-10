'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { obtenerTodasLasPreguntas } from '../../utils/questionUtils';
import { obtenerRespuestaCorrectaTexto, obtenerLetraOpcion } from '../../lib/formatters';
import { PreguntaSeleccionada } from '../../types';
import { 
  ArrowLeftIcon, 
  BookOpenIcon,
  EyeIcon,
  EyeSlashIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';
import { Footer, Card, Badge } from '../../components';

type FiltroTarea = 'todas' | 'tarea1' | 'tarea2' | 'tarea3';
type FiltroTipo = 'todos' | 'opcion_multiple' | 'verdadero_falso';

export default function BancoPage() {
  const router = useRouter();
  const todasLasPreguntas = obtenerTodasLasPreguntas();
  
  const [filtroTarea, setFiltroTarea] = useState<FiltroTarea>('todas');
  const [filtroTipo, setFiltroTipo] = useState<FiltroTipo>('todos');
  const [respuestasVisibles, setRespuestasVisibles] = useState<Set<string>>(new Set());
  const [mostrarTodasRespuestas, setMostrarTodasRespuestas] = useState(false);

  // Filtrar preguntas
  const preguntasFiltradas = todasLasPreguntas.filter(pregunta => {
    // Filtro por tarea
    if (filtroTarea !== 'todas') {
      if (filtroTarea === 'tarea1' && !pregunta.id.startsWith('t1_')) return false;
      if (filtroTarea === 'tarea2' && !pregunta.id.startsWith('t2_')) return false;
      if (filtroTarea === 'tarea3' && !pregunta.id.startsWith('t3_')) return false;
    }
    
    // Filtro por tipo
    if (filtroTipo !== 'todos' && pregunta.tipo !== filtroTipo) return false;
    
    return true;
  });

  // Estadísticas
  const totalT1 = todasLasPreguntas.filter(p => p.id.startsWith('t1_')).length;
  const totalT2 = todasLasPreguntas.filter(p => p.id.startsWith('t2_')).length;
  const totalT3 = todasLasPreguntas.filter(p => p.id.startsWith('t3_')).length;

  const toggleRespuesta = (id: string) => {
    const nuevasVisibles = new Set(respuestasVisibles);
    if (nuevasVisibles.has(id)) {
      nuevasVisibles.delete(id);
    } else {
      nuevasVisibles.add(id);
    }
    setRespuestasVisibles(nuevasVisibles);
  };

  const toggleTodasRespuestas = () => {
    if (mostrarTodasRespuestas) {
      setRespuestasVisibles(new Set());
    } else {
      const todasIds = new Set(preguntasFiltradas.map(p => p.id));
      setRespuestasVisibles(todasIds);
    }
    setMostrarTodasRespuestas(!mostrarTodasRespuestas);
  };

  const obtenerNombreTarea = (pregunta: PreguntaSeleccionada): string => {
    if (pregunta.id.startsWith('t1_')) return 'Tarea 1';
    if (pregunta.id.startsWith('t2_')) return 'Tarea 2';
    if (pregunta.id.startsWith('t3_')) return 'Tarea 3';
    return 'Tarea';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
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
              <h1 className="text-2xl font-bold text-gray-900 flex items-center justify-center">
                <BookOpenIcon className="w-6 h-6 mr-2" />
                Banco de Preguntas
              </h1>
              <p className="text-sm text-gray-600">Todas las preguntas organizadas por tarea</p>
            </div>
            <div className="w-32"></div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Estadísticas */}
        <Card className="mb-6">
          <div className="text-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Total de Preguntas Disponibles
            </h2>
            <div className="text-4xl font-bold text-blue-600">
              {todasLasPreguntas.length}
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{totalT1}</div>
              <div className="text-sm text-gray-600">Tarea 1</div>
              <div className="text-xs text-gray-500">Gobierno y legislación</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{totalT2}</div>
              <div className="text-sm text-gray-600">Tarea 2</div>
              <div className="text-xs text-gray-500">Derechos y deberes</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{totalT3}</div>
              <div className="text-sm text-gray-600">Tarea 3</div>
              <div className="text-xs text-gray-500">Organización territorial</div>
            </div>
          </div>
        </Card>

        {/* Filtros */}
        <Card className="mb-6">
          <div className="flex items-center mb-4">
            <FunnelIcon className="w-5 h-5 mr-2 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">Filtros</h3>
          </div>
          
          {/* Filtro por Tarea */}
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Por Tarea:</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFiltroTarea('todas')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filtroTarea === 'todas'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Todas ({todasLasPreguntas.length})
              </button>
              <button
                onClick={() => setFiltroTarea('tarea1')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filtroTarea === 'tarea1'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                }`}
              >
                Tarea 1 ({totalT1})
              </button>
              <button
                onClick={() => setFiltroTarea('tarea2')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filtroTarea === 'tarea2'
                    ? 'bg-green-600 text-white shadow-md'
                    : 'bg-green-50 text-green-700 hover:bg-green-100'
                }`}
              >
                Tarea 2 ({totalT2})
              </button>
              <button
                onClick={() => setFiltroTarea('tarea3')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filtroTarea === 'tarea3'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                }`}
              >
                Tarea 3 ({totalT3})
              </button>
            </div>
          </div>

          {/* Filtro por Tipo */}
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Por Tipo:</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFiltroTipo('todos')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filtroTipo === 'todos'
                    ? 'bg-gray-700 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Todos
              </button>
              <button
                onClick={() => setFiltroTipo('opcion_multiple')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filtroTipo === 'opcion_multiple'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                }`}
              >
                Opción Múltiple
              </button>
              <button
                onClick={() => setFiltroTipo('verdadero_falso')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filtroTipo === 'verdadero_falso'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                }`}
              >
                Verdadero/Falso
              </button>
            </div>
          </div>

          {/* Botón para mostrar/ocultar todas */}
          <div className="pt-4 border-t border-gray-200">
            <button
              onClick={toggleTodasRespuestas}
              className="inline-flex items-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 font-medium transition-all"
            >
              {mostrarTodasRespuestas ? (
                <>
                  <EyeSlashIcon className="w-5 h-5 mr-2" />
                  Ocultar Todas las Respuestas
                </>
              ) : (
                <>
                  <EyeIcon className="w-5 h-5 mr-2" />
                  Mostrar Todas las Respuestas
                </>
              )}
            </button>
          </div>
        </Card>

        {/* Información de resultados */}
        <div className="mb-4 text-center">
          <p className="text-gray-600">
            Mostrando <span className="font-bold text-blue-600">{preguntasFiltradas.length}</span> preguntas
          </p>
        </div>

        {/* Lista de Preguntas */}
        <div className="space-y-4">
          {preguntasFiltradas.map((pregunta) => {
            const mostrarRespuesta = respuestasVisibles.has(pregunta.id);
            const numeroGlobal = todasLasPreguntas.indexOf(pregunta) + 1;

            return (
              <Card key={pregunta.id} className="hover:shadow-xl transition-shadow">
                {/* Header de la pregunta */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-700">
                      #{numeroGlobal}
                    </span>
                    <Badge 
                      variant={pregunta.tipo === 'opcion_multiple' ? 'primary' : 'info'}
                      size="sm"
                    >
                      {pregunta.tipo === 'opcion_multiple' ? 'Opción Múltiple' : 'Verdadero/Falso'}
                    </Badge>
                    <Badge variant="default" size="sm">
                      {obtenerNombreTarea(pregunta)}
                    </Badge>
                  </div>
                  
                  {/* Botón para ver respuesta */}
                  <button
                    onClick={() => toggleRespuesta(pregunta.id)}
                    className={`flex items-center px-3 py-1.5 rounded-lg font-medium text-sm transition-all ${
                      mostrarRespuesta
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {mostrarRespuesta ? (
                      <>
                        <EyeSlashIcon className="w-4 h-4 mr-1" />
                        Ocultar
                      </>
                    ) : (
                      <>
                        <EyeIcon className="w-4 h-4 mr-1" />
                        Ver Respuesta
                      </>
                    )}
                  </button>
                </div>

                {/* Pregunta */}
                <div className="mb-4">
                  <p className="text-gray-900 font-medium leading-relaxed">
                    {pregunta.pregunta}
                  </p>
                </div>

                {/* Opciones */}
                {pregunta.tipo === 'opcion_multiple' && pregunta.opciones ? (
                  <div className="space-y-2 mb-4">
                    {pregunta.opciones.map((opcion, opcionIndex) => {
                      const esCorrecta = opcionIndex === pregunta.respuestaCorrecta;
                      const mostrarCorrecta = mostrarRespuesta && esCorrecta;

                      return (
                        <div
                          key={opcionIndex}
                          className={`p-3 rounded-lg border-2 transition-all ${
                            mostrarCorrecta
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 bg-gray-50'
                          }`}
                        >
                          <div className="flex items-start">
                            <span className="font-bold text-gray-700 mr-3 min-w-[25px]">
                              {obtenerLetraOpcion(opcionIndex)})
                            </span>
                            <span className={`flex-1 ${mostrarCorrecta ? 'font-semibold text-green-900' : 'text-gray-700'}`}>
                              {opcion}
                            </span>
                            {mostrarCorrecta && (
                              <span className="ml-2 text-green-600 font-bold">✓</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  // Verdadero/Falso
                  <div className="space-y-2 mb-4">
                    <div
                      className={`p-3 rounded-lg border-2 transition-all ${
                        mostrarRespuesta && pregunta.respuestaCorrecta === true
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`${
                          mostrarRespuesta && pregunta.respuestaCorrecta === true
                            ? 'font-semibold text-green-900'
                            : 'text-gray-700'
                        }`}>
                          Verdadero
                        </span>
                        {mostrarRespuesta && pregunta.respuestaCorrecta === true && (
                          <span className="text-green-600 font-bold">✓</span>
                        )}
                      </div>
                    </div>
                    <div
                      className={`p-3 rounded-lg border-2 transition-all ${
                        mostrarRespuesta && pregunta.respuestaCorrecta === false
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`${
                          mostrarRespuesta && pregunta.respuestaCorrecta === false
                            ? 'font-semibold text-green-900'
                            : 'text-gray-700'
                        }`}>
                          Falso
                        </span>
                        {mostrarRespuesta && pregunta.respuestaCorrecta === false && (
                          <span className="text-green-600 font-bold">✓</span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Explicación (si existe) */}
                {mostrarRespuesta && pregunta.explicacion && (
                  <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                    <p className="text-sm text-blue-900">
                      <span className="font-bold">💡 Explicación:</span>
                      <br />
                      <span className="mt-1 block">{pregunta.explicacion}</span>
                    </p>
                  </div>
                )}

                {/* Respuesta correcta (si está visible) */}
                {mostrarRespuesta && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">Respuesta correcta: </span>
                      <span className="text-green-700 font-bold">
                        {obtenerRespuestaCorrectaTexto(pregunta)}
                      </span>
                    </p>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Mensaje si no hay resultados */}
        {preguntasFiltradas.length === 0 && (
          <Card className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No hay preguntas que coincidan con los filtros seleccionados
            </p>
          </Card>
        )}

        {/* Footer legal */}
        <Footer className="mt-12" />
      </div>
    </div>
  );
}

