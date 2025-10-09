/**
 * Componente Timer
 * Muestra el tiempo restante de la prueba
 */

import React from 'react';
import { ClockIcon } from '@heroicons/react/24/outline';
import { formatearTiempo } from '../lib/formatters';

interface TimerProps {
  tiempoRestante: number;
  className?: string;
}

export function Timer({ tiempoRestante, className = '' }: TimerProps) {
  const esUrgente = tiempoRestante < 5 * 60 * 1000; // Menos de 5 minutos
  const esCritico = tiempoRestante < 1 * 60 * 1000; // Menos de 1 minuto

  const colorClass = esCritico
    ? 'text-red-600 animate-pulse'
    : esUrgente
    ? 'text-yellow-600'
    : 'text-gray-600';

  return (
    <div className={`flex items-center text-sm ${colorClass} ${className}`}>
      <ClockIcon className="w-4 h-4 mr-1" />
      <span className="font-medium">{formatearTiempo(tiempoRestante)}</span>
    </div>
  );
}

