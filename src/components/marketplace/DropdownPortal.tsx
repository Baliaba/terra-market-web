'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface DropdownPortalProps {
  children: React.ReactNode;
  isOpen: boolean;
  buttonRef: React.RefObject<HTMLButtonElement>;
  className?: string;
  onClose?: () => void;
}

export function DropdownPortal({ children, isOpen, buttonRef, className = '', onClose }: DropdownPortalProps) {
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (isOpen && buttonRef.current && mounted) {
      const updatePosition = () => {
        const rect = buttonRef.current!.getBoundingClientRect();
        setPosition({
          top: rect.bottom + window.scrollY + 8,
          left: rect.left + window.scrollX,
          width: rect.width
        });
      };

      updatePosition();
      
      // Mettre à jour la position lors du scroll/resize
      const handleUpdate = () => updatePosition();
      window.addEventListener('scroll', handleUpdate);
      window.addEventListener('resize', handleUpdate);

      return () => {
        window.removeEventListener('scroll', handleUpdate);
        window.removeEventListener('resize', handleUpdate);
      };
    }
  }, [isOpen, buttonRef, mounted]);

  if (!mounted || !isOpen) {
    return null;
  }

  return createPortal(
    <>
      {/* Overlay pour fermer au clic à l'extérieur */}
      {onClose && (
        <div
          className="fixed inset-0 z-[9998]"
          onClick={onClose}
        />
      )}
      
      {/* Dropdown content */}
      <div
        className={`fixed z-[9999] ${className}`}
        style={{
          top: position.top,
          left: position.left,
          minWidth: Math.max(position.width, 200)
        }}
      >
        {children}
      </div>
    </>,
    document.body
  );
}
