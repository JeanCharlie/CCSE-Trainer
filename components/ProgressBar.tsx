/**
 * Componente ProgressBar
 * Barra de progreso con animaciones suaves
 */

import React from 'react';

interface ProgressBarProps {
  progreso: number; // 0-100
  altura?: 'sm' | 'md' | 'lg';
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  showLabel?: boolean;
  label?: string;
}

const alturaClasses = {
  sm: 'h-1',
  md: 'h-2',
  lg: 'h-3',
};

const colorClasses = {
  blue: 'bg-blue-600',
  green: 'bg-green-600',
  yellow: 'bg-yellow-600',
  red: 'bg-red-600',
  purple: 'bg-purple-600',
};

export function ProgressBar({ 
  progreso, 
  altura = 'md', 
  color = 'blue',
  showLabel = false,
  label 
}: ProgressBarProps) {
  const progresoLimitado = Math.min(100, Math.max(0, progreso));

  return (
    <div className="w-full">
      <div className={`w-full bg-gray-200 rounded-full ${alturaClasses[altura]}`}>
        <div
          className={`${colorClasses[color]} ${alturaClasses[altura]} rounded-full transition-all duration-300`}
          style={{ width: `${progresoLimitado}%` }}
        />
      </div>
      {showLabel && (
        <div className="text-center text-sm text-gray-600 mt-2">
          {label || `${Math.round(progresoLimitado)}%`}
        </div>
      )}
    </div>
  );
}

