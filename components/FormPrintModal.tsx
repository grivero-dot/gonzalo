
import React, { useState } from 'react';
import { AttachedFile } from '../types';
import { EmailComposeModal } from './EmailComposeModal';

interface FormPrintModalProps {
  onClose: () => void;
  attachments: AttachedFile[];
  onAttachmentsChange: (files: AttachedFile[]) => void;
  isMultiClient: boolean;
}

const REPORT_NAMES = [
  "electronica unica",
  "Factura",
  "Factura Electrónica Única (solo descripción) Nuevo Diseño",
  "Factura Electrónica Única Nuevo Diseño",
  "factura leyenda"
];

export const FormPrintModal: React.FC<FormPrintModalProps> = ({ onClose, attachments, onAttachmentsChange, isMultiClient }) => {
  const [selectedReports, setSelectedReports] = useState<Set<number>>(new Set());
  const [showEmailModal, setShowEmailModal] = useState(false);

  const toggleReportSelection = (idx: number) => {
    const next = new Set(selectedReports);
    if (next.has(idx)) next.delete(idx);
    else next.add(idx);
    setSelectedReports(next);
  };

  if (showEmailModal) {
    return <EmailComposeModal onClose={() => setShowEmailModal(false)} onSend={onClose} isMultiClient={isMultiClient} />;
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-[1px]" onClick={onClose}></div>
      
      {/* Adjusted max-width from 800px to 650px */}
      <div className="relative bg-white w-full max-w-[650px] border border-[#aab] shadow-2xl flex flex-col overflow-hidden animate-in fade-in duration-150">
        
        {/* Table Content */}
        <div className="flex-1 overflow-auto bg-[#f0f0f0]">
          <table className="w-full text-[12px] border-collapse bg-white">
            <thead className="bg-[#e4e7eb] border-b border-[#ccc] text-[#555]">
              <tr>
                <th className="w-8 px-2 py-1.5 border-r border-[#ccc]"><input type="checkbox" className="w-3.5 h-3.5" /></th>
                <th className="px-3 py-1.5 border-r border-[#ccc] text-left font-normal">Nombre</th>
                <th className="w-24 px-3 py-1.5 text-left font-normal">Copias</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee]">
              {REPORT_NAMES.map((name, idx) => (
                <tr key={idx} className="hover:bg-blue-50/30 group">
                  <td className="px-2 py-1 border-r border-[#eee] text-center">
                    <input 
                      type="checkbox" 
                      className="w-3.5 h-3.5" 
                      checked={selectedReports.has(idx)}
                      onChange={() => toggleReportSelection(idx)}
                    />
                  </td>
                  <td className="px-3 py-1 border-r border-[#eee] text-[#444] font-medium">{name}</td>
                  <td className="px-3 py-1">
                    <input 
                      type="text" 
                      defaultValue="1" 
                      className="w-full px-1 border border-[#ccc] text-center outline-none focus:border-blue-500"
                    />
                  </td>
                </tr>
              ))}
              {[...Array(2)].map((_, i) => (
                <tr key={`empty-${i}`} className="h-7">
                  <td className="border-r border-[#eee]"></td>
                  <td className="border-r border-[#eee]"></td>
                  <td></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination bar */}
        <div className="bg-white border-t border-b border-[#eee] py-2 flex justify-center items-center gap-4 text-[13px] text-[#00a38d] font-medium">
          <button className="flex items-center gap-1 hover:opacity-70">
            <span className="text-[10px]">◀</span> Anterior
          </button>
          <span className="text-gray-700">1 / 1</span>
          <button className="flex items-center gap-1 hover:opacity-70">
            Siguiente <span className="text-[10px]">▶</span>
          </button>
        </div>

        {/* Action Buttons Footer Area */}
        <div className="p-4 bg-white">
          <div className="flex flex-wrap justify-end items-center gap-2">
            <button 
              onClick={() => setShowEmailModal(true)}
              className="bg-[#00cba9] hover:bg-[#00b093] text-white px-3 py-1.5 text-[11px] font-medium min-w-[90px] transition-colors"
            >
              Enviar por mail
            </button>
            <button className="bg-[#00cba9] hover:bg-[#00b093] text-white px-3 py-1.5 text-[11px] font-medium min-w-[90px] transition-colors">
              Previsualizar
            </button>
            <button className="bg-[#00cba9] hover:bg-[#00b093] text-white px-3 py-1.5 text-[11px] font-medium min-w-[90px] transition-colors">
              Imprimir
            </button>
            <button onClick={onClose} className="bg-[#00cba9] hover:bg-[#00b093] text-white px-3 py-1.5 text-[11px] font-medium min-w-[90px] transition-colors">
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
