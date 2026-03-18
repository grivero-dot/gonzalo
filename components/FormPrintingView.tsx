
import React, { useState, useMemo } from 'react';
import { FormPrintModal } from './FormPrintModal';
import { AttachedFile } from '../types';

interface FormPrintingViewProps {
  onBack?: () => void;
}

export const FormPrintingView: React.FC<FormPrintingViewProps> = ({ onBack }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [attachments, setAttachments] = useState<AttachedFile[]>([]);
  const [errorModalVisible, setErrorModalVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const mockData = [
    { id: '1', docType: 'Factura de Compra', number: 'FC - 354', voucher: 'A-0001-00004', date: '12-01-2026', status: 'Activa', org: 'Metrónomo', notified: '' },
    { id: '2', docType: 'Factura de Compra', number: 'FC - 353', voucher: 'A-0001-00045', date: '12-01-2026', status: 'Activa', org: 'Metrónomo', notified: '' },
    { id: '3', docType: 'Factura de Compra', number: 'FC - 352', voucher: 'A-0001-00052', date: '12-01-2026', status: 'Activa', org: 'PUIG EJEMPLO', notified: '' },
  ];

  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return mockData;
    const lower = searchTerm.toLowerCase();
    return mockData.filter(row => 
      row.docType.toLowerCase().includes(lower) ||
      row.number.toLowerCase().includes(lower) ||
      row.voucher.toLowerCase().includes(lower) ||
      row.org.toLowerCase().includes(lower)
    );
  }, [searchTerm, mockData]);

  const toggleRow = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const toggleAll = () => {
    if (selectedIds.size === filteredData.length && filteredData.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredData.map(m => m.id)));
    }
  };

  const handleOpenModal = () => {
    if (selectedIds.size === 0) {
      setErrorModalVisible(true);
      return;
    }
    setIsModalOpen(true);
  };

  const handleAttachmentsChange = (files: AttachedFile[]) => {
    setAttachments(files);
  };

  return (
    <div className="flex flex-col h-full space-y-3 bg-white animate-in fade-in duration-300 relative">
      {/* High Fidelity Error Modal */}
      {errorModalVisible && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setErrorModalVisible(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[4px] shadow-2xl flex flex-col p-8 text-center animate-in zoom-in duration-200">
            <button 
              onClick={() => setErrorModalVisible(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="space-y-4 text-gray-700">
              <h3 className="text-[17px] font-medium text-gray-800">Se produjo una excepción</h3>
              <div className="space-y-1">
                <p className="text-[16px] font-bold">Mensaje: No tiene nada seleccionado</p>
                <div className="text-[14px] text-gray-500 space-y-0.5 pt-2 text-left px-4">
                  <p>Archivo: </p><p>Función: </p><p>Línea: </p>
                </div>
              </div>
            </div>
            <div className="mt-8 flex justify-center">
              <button 
                onClick={() => setErrorModalVisible(false)}
                className="bg-[#00cba9] hover:bg-[#00b093] text-white px-10 py-2 rounded-[4px] text-sm font-medium transition-colors shadow-sm"
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Title Header */}
      <div className="flex justify-between items-center border-b border-gray-100 pb-2 px-1">
        <div className="flex items-center gap-3">
          {onBack && (
            <button onClick={onBack} className="text-gray-400 hover:text-gray-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
          )}
          <h2 className="text-[#555] text-[18px] font-normal">Impresión de Formularios - default</h2>
          <button className="text-[#00bcd4] hover:bg-cyan-50 border border-gray-200 rounded-full p-1 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          </button>
        </div>
        <div className="text-[#00c9a7] text-[13px] hover:underline cursor-pointer flex items-center gap-1 font-medium">
          Formatos <span className="text-[10px]">⌵</span>
        </div>
      </div>

      {/* Parameters Bar */}
      <div className="bg-[#fcfcfc] border border-[#eee] rounded p-1.5 flex flex-wrap gap-x-4 gap-y-1 items-center text-[11px]">
        <div className="flex items-center gap-1 text-[#007bff] font-medium pr-2 border-r border-[#ddd]">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" /></svg>
          <span>Parámetros 〉</span>
        </div>
        {[
          { label: 'Fecha Desde', value: '01-01-2026' },
          { label: 'Fecha Hasta', value: '27-01-2026' },
          { label: 'Tipo Documento', value: 'Factura de Compra' },
          { label: 'Empresa-Sucursal', value: 'Parker S.A.' },
          { label: 'Mail enviado', value: 'Todos' }
        ].map((p, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <span className="text-[#aaa]">{p.label}</span>
            <span className="bg-[#f3f3f3] border border-[#e5e5e5] px-2 py-0.5 rounded text-[#333] font-bold">{p.value}</span>
          </div>
        ))}
      </div>

      {/* Grid Label and Right Controls */}
      <div className="flex justify-between items-end px-1 -mb-1">
        <div className="text-[#ff0066] text-[13px] font-bold uppercase tracking-tight">Grilla</div>
        <div className="flex items-center gap-4 text-[#007bff] text-[11px] font-medium">
          <span className="cursor-pointer flex items-center gap-0.5">Espacio de trabajo <span className="text-[8px]">⌵</span></span>
          <span className="cursor-pointer flex items-center gap-0.5">Alertas <span className="text-[8px]">⌵</span></span>
          <span className="cursor-pointer flex items-center gap-0.5">Visibilidad de campos <span className="text-[8px]">⌵</span></span>
        </div>
      </div>

      {/* Grid Toolbar */}
      <div className="flex justify-between items-center text-[12px] px-1 py-1">
        <div className="flex items-center h-5">
          <button className="flex items-center gap-1.5 text-[#007bff] hover:underline px-3 border-r border-[#ddd]">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 00-2 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
            <span>Imprimir</span>
          </button>
          <button className="flex items-center gap-1.5 text-[#007bff] hover:underline px-3 border-r border-[#ddd]">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            <span>Exportar</span>
          </button>
          <button 
            onClick={handleOpenModal}
            className="flex items-center gap-1.5 text-[#007bff] hover:underline px-3 border-r border-[#ddd]"
          >
            <span>Imprimir / enviar formularios</span>
          </button>
          
          <div className="flex items-center border border-[#ddd] px-2 rounded-sm bg-white mx-2 h-[22px]">
            <input 
              type="text" 
              placeholder="Buscar..." 
              className="outline-none py-0.5 text-[11px] w-32 placeholder-gray-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="text-[#007bff] hover:text-blue-700 pl-1 border-l border-[#eee] ml-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
          </div>

          <button className="text-[#007bff] hover:bg-gray-50 px-2 ml-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
          </button>
        </div>
      </div>

      {/* Main Grid Table - All Centered */}
      <div className="flex-1 border border-[#ddd] rounded-sm overflow-hidden bg-white">
        <table className="w-full text-[12px] border-collapse">
          <thead className="bg-[#f5f7f9] border-b border-[#00bcd4] text-gray-500 font-normal">
            <tr className="h-9">
              <th className="px-2 w-10 border-r border-[#ddd] text-center">
                <input 
                  type="checkbox" 
                  className="w-3.5 h-3.5" 
                  checked={selectedIds.size === filteredData.length && filteredData.length > 0} 
                  onChange={toggleAll} 
                />
              </th>
              <th className="px-3 border-r border-[#ddd] text-center font-normal">Documento</th>
              <th className="px-3 border-r border-[#ddd] text-center font-normal">Numero</th>
              <th className="px-3 border-r border-[#ddd] text-center font-normal">Comprobante</th>
              <th className="px-3 border-r border-[#ddd] text-center font-normal">Fecha</th>
              <th className="px-3 border-r border-[#ddd] text-center font-normal">Estado</th>
              <th className="px-3 border-r border-[#ddd] text-center font-normal">Organizacion</th>
              <th className="px-3 text-center font-normal">Notificada</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredData.length > 0 ? filteredData.map((row, idx) => (
              <tr 
                key={row.id} 
                className={`h-8 transition-colors ${selectedIds.has(row.id) ? 'bg-[#dbeafe]' : (idx % 2 === 0 ? 'bg-white' : 'bg-[#fcfcfc]')}`}
              >
                <td className="px-2 border-r border-[#eee] text-center">
                  <input type="checkbox" className="w-3.5 h-3.5" checked={selectedIds.has(row.id)} onChange={() => toggleRow(row.id)} />
                </td>
                <td className="px-3 border-r border-[#eee] text-[#444] text-center">{row.docType}</td>
                <td className="px-3 border-r border-[#eee] text-[#444] text-center">{row.number}</td>
                <td className="px-3 border-r border-[#eee] text-[#444] text-center">{row.voucher}</td>
                <td className="px-3 border-r border-[#eee] text-[#444] text-center">{row.date}</td>
                <td className="px-3 border-r border-[#eee] text-[#444] text-center">{row.status}</td>
                <td className="px-3 border-r border-[#eee] text-[#444] text-center">{row.org}</td>
                <td className="px-3 text-[#444] text-center">{row.notified}</td>
              </tr>
            )) : (
               <tr>
                <td colSpan={8} className="px-3 py-10 text-center text-gray-400 italic font-medium">
                  No se encontraron resultados para "{searchTerm}"
                </td>
              </tr>
            )}
            {/* Filler rows for height */}
            {filteredData.length < 10 && [...Array(10 - filteredData.length)].map((_, i) => (
              <tr key={`filler-${i}`} className="h-8 border-b border-gray-50">
                <td className="border-r border-[#eee]"></td><td className="border-r border-[#eee]"></td>
                <td className="border-r border-[#eee]"></td><td className="border-r border-[#eee]"></td>
                <td className="border-r border-[#eee]"></td><td className="border-r border-[#eee]"></td>
                <td className="border-r border-[#eee]"></td><td></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <FormPrintModal 
          attachments={attachments}
          onClose={() => setIsModalOpen(false)} 
          onAttachmentsChange={handleAttachmentsChange}
          isMultiClient={selectedIds.size > 1}
        />
      )}
    </div>
  );
};
