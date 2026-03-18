
import React from 'react';

interface VentasDashboardViewProps {
  onNavigate: (view: 'batch-invoicing' | 'form-printing') => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const VentasDashboardView: React.FC<VentasDashboardViewProps> = ({ onNavigate, isOpen, onToggle }) => {
  return (
    <div className="bg-white h-full flex flex-col shadow-sm border border-gray-100 animate-in fade-in duration-300 overflow-hidden">
      {/* Header Bar - Mantiene la estructura limpia sin el botón VENTAS anterior */}
      <div className="flex items-center justify-between px-6 pt-6 pb-2 border-b border-gray-100 shrink-0">
        <div className="flex items-center gap-12 w-full max-w-5xl pl-2">
          {/* Opción de búsqueda */}
          <div className="flex items-center gap-2 text-gray-400 mb-1 cursor-pointer hover:text-gray-600 transition-colors">
            <svg className="w-4 h-4 text-[#00bcd4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-[13px] font-normal">Buscar</span>
          </div>
        </div>
        
        <button 
          onClick={onToggle}
          className="text-gray-400 hover:text-gray-600 transition-colors mb-2"
          title="Cerrar opciones"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Content Area - Implementación de deslizamiento horizontal hacia la izquierda */}
      <div 
        className={`flex-1 transition-all duration-500 ease-in-out px-16 pt-16 transform ${
          isOpen 
            ? 'opacity-100 translate-x-0' 
            : 'opacity-0 -translate-x-12 pointer-events-none'
        }`}
      >
        <div className="w-full max-w-md">
          {/* Column: Informes con alineación a la izquierda */}
          <div className="space-y-6">
            <h3 className="text-[#334155] text-[14px] font-bold tracking-wider uppercase mb-6 text-left">Informes</h3>
            
            <div className="flex flex-col space-y-5 items-start">
              <button 
                onClick={() => onNavigate('batch-invoicing')}
                className="group flex items-center gap-2 text-gray-600 text-[15px] font-normal text-left hover:text-[#00bcd4] transition-colors"
              >
                <span>Administración de facturación por lote</span>
                <span className="w-4 h-4 rounded-full border border-[#00bcd4] text-[#00bcd4] text-[9px] flex items-center justify-center font-bold">?</span>
              </button>
              
              <button 
                onClick={() => onNavigate('form-printing')}
                className="group flex items-center gap-2 text-gray-600 text-[15px] font-normal text-left hover:text-[#00bcd4] transition-colors"
              >
                <span>Impresión de formularios</span>
                <span className="w-4 h-4 rounded-full border border-[#00bcd4] text-[#00bcd4] text-[9px] flex items-center justify-center font-bold">?</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
