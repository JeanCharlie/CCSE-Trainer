/**
 * Componente Footer con aviso legal
 * Se muestra en todas las páginas de la aplicación
 */

import React from 'react';

interface FooterProps {
  className?: string;
}

export function Footer({ className = '' }: FooterProps) {
  return (
    <footer className={`text-center py-6 text-sm text-gray-500 border-t border-gray-200 ${className}`}>
      <div className="max-w-4xl mx-auto px-4">
        <p className="mb-2 font-medium text-gray-600">
          ⚠️ Aplicación de práctica independiente - No oficial
        </p>
        <p className="text-xs text-gray-500 mb-2">
          No está afiliada con el Instituto Cervantes ni ninguna institución oficial.
        </p>
        <p className="text-xs text-gray-400">
          Para el examen oficial CCSE, visite:{' '}
          <a 
            href="https://examenes.cervantes.es/es/ccse/que-es" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-700 underline font-medium"
          >
            examenes.cervantes.es
          </a>
        </p>
      </div>
    </footer>
  );
}

