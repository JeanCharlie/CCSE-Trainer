/**
 * Componente Alert
 * Mensajes informativos, de advertencia, error o éxito
 */

import React from 'react';
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  XCircleIcon,
  InformationCircleIcon 
} from '@heroicons/react/24/outline';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

const variantConfig = {
  info: {
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-800',
    titleColor: 'text-blue-900',
    icon: <InformationCircleIcon className="w-5 h-5 flex-shrink-0" />,
    iconColor: 'text-blue-600',
  },
  success: {
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-800',
    titleColor: 'text-green-900',
    icon: <CheckCircleIcon className="w-5 h-5 flex-shrink-0" />,
    iconColor: 'text-green-600',
  },
  warning: {
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
    textColor: 'text-yellow-800',
    titleColor: 'text-yellow-900',
    icon: <ExclamationTriangleIcon className="w-5 h-5 flex-shrink-0" />,
    iconColor: 'text-yellow-600',
  },
  error: {
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    textColor: 'text-red-800',
    titleColor: 'text-red-900',
    icon: <XCircleIcon className="w-5 h-5 flex-shrink-0" />,
    iconColor: 'text-red-600',
  },
};

export function Alert({ 
  variant = 'info', 
  title, 
  children, 
  icon,
  className = '' 
}: AlertProps) {
  const config = variantConfig[variant];
  const displayIcon = icon || config.icon;

  return (
    <div 
      className={`
        ${config.bgColor} 
        ${config.borderColor} 
        border rounded-lg p-4 flex items-start
        ${className}
      `.trim().replace(/\s+/g, ' ')}
    >
      <div className={`${config.iconColor} mr-3 mt-0.5`}>
        {displayIcon}
      </div>
      <div className="flex-1">
        {title && (
          <h4 className={`font-bold ${config.titleColor} mb-1`}>
            {title}
          </h4>
        )}
        <div className={`${config.textColor} text-sm`}>
          {children}
        </div>
      </div>
    </div>
  );
}

