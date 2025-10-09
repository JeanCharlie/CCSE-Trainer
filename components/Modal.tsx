/**
 * Componente Modal reutilizable
 * Modal accesible y con animaciones suaves
 */

import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
}

const maxWidthClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
};

export function Modal({ isOpen, onClose, children, maxWidth = 'md' }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-2xl shadow-2xl ${maxWidthClasses[maxWidth]} w-full p-8 transform transition-all`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

interface ModalHeaderProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconBgColor?: string;
}

export function ModalHeader({ children, icon, iconBgColor = 'bg-yellow-100' }: ModalHeaderProps) {
  return (
    <div className="text-center">
      {icon && (
        <div className={`mx-auto flex items-center justify-center h-16 w-16 rounded-full ${iconBgColor} mb-4`}>
          {icon}
        </div>
      )}
      {children}
    </div>
  );
}

interface ModalTitleProps {
  children: React.ReactNode;
}

export function ModalTitle({ children }: ModalTitleProps) {
  return (
    <h3 className="text-2xl font-bold text-gray-900 mb-3">
      {children}
    </h3>
  );
}

interface ModalContentProps {
  children: React.ReactNode;
}

export function ModalContent({ children }: ModalContentProps) {
  return (
    <div className="mb-6">
      {children}
    </div>
  );
}

interface ModalActionsProps {
  children: React.ReactNode;
}

export function ModalActions({ children }: ModalActionsProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {children}
    </div>
  );
}

