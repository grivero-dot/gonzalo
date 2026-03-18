
import React from 'react';

export const DesignSpecSidebar: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <div className="p-6 space-y-8 h-full">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-slate-800 border-b-2 border-blue-600 pb-1">Propuesta UX/UI</h3>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl font-light">&times;</button>
      </div>

      <section className="space-y-4">
        <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">1. Ofuscación de Datos</h4>
        <p className="text-[13px] text-slate-600 leading-relaxed">
          Campos sensibles protegidos. Todos los clientes y montos han sido modificados para mantener privacidad corporativa en el prototipo.
        </p>
      </section>

      <section className="space-y-4">
        <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">2. Coordenadas de Diseño</h4>
        <div className="space-y-3 text-[12px]">
          <div className="flex gap-3">
            <span className="font-bold text-blue-600 shrink-0">Botonera:</span>
            <p>Botones de acción con h-4 (16px) y espaciado comprimido para optimización de espacio vertical.</p>
          </div>
          <div className="flex gap-3">
            <span className="font-bold text-blue-600 shrink-0">Área:</span>
            <p>Zona de adjuntos integrada en modal con feedback dinámico de selección.</p>
          </div>
          <div className="flex gap-3">
            <span className="font-bold text-blue-600 shrink-0">Iconografía:</span>
            <p>Uso exclusivo de SVGs lineales para evitar ruido visual y mantener sobriedad ERP.</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">3. Estados del Sistema</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[13px] text-slate-600">
            <div className="w-2 h-2 bg-slate-100 border border-slate-300 rounded-sm"></div>
            <span>Input Read-Only: #f5f5f5</span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-slate-600">
            <div className="w-2 h-2 bg-[#007bff] rounded-sm"></div>
            <span>Primary Action: Blue (700)</span>
          </div>
        </div>
      </section>

      <section className="space-y-4 pt-4 border-t">
        <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">4. Contingencia</h4>
        <div className="flex items-center gap-2 p-2 bg-green-50 rounded border border-green-200">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
          <span className="text-[10px] font-bold text-green-700 uppercase">File Service Connected</span>
        </div>
      </section>
    </div>
  );
};
