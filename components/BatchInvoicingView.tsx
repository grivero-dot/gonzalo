
import React, { useState, useMemo } from 'react';
import { InvoiceRow, AttachedFile } from '../types';
import { FormPrintModal } from './FormPrintModal';

interface BatchInvoicingViewProps {
  title?: string;
  onBack?: () => void;
}

export const BatchInvoicingView: React.FC<BatchInvoicingViewProps> = ({ 
  title = "Administración de facturación por lote - General (default)",
  onBack 
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [attachments, setAttachments] = useState<AttachedFile[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [errorModalVisible, setErrorModalVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const mockInvoices: InvoiceRow[] = [
    { id: 'FACTVEN - 208', date: '20-01-2025', invoiceNumber: 'A-0001-00000072', clientName: 'Luis Lopez', amount: 1520.21, status: 'Pending', reportType: 'PESOS' },
    { id: 'FACTVEN - 209', date: '20-01-2025', invoiceNumber: 'A-0001-00000073', clientName: 'Luis Lopez', amount: 1520.21, status: 'Pending', reportType: 'PESOS' },
    { id: 'FACTVEN - 224', date: '23-03-2025', invoiceNumber: 'A-0001-00000074', clientName: 'CARRIZO PRUEBA', amount: 36450.00, status: 'Pending', reportType: 'PESOS' },
    { id: 'FACTVEN - 225', date: '23-03-2025', invoiceNumber: 'A-0001-00000075', clientName: 'CARRIZO PRUEBA', amount: 36450.00, status: 'Pending', reportType: 'PESOS' },
    { id: 'FACTVEN - 226', date: '25-03-2025', invoiceNumber: 'A-0001-00000076', clientName: 'CARRIZO PRUEBA', amount: 42525.00, status: 'Pending', reportType: 'PESOS' },
    { id: 'FACTVEN - 227', date: '25-03-2025', invoiceNumber: 'A-0001-00000077', clientName: 'CARRIZO PRUEBA', amount: 36450.00, status: 'Pending', reportType: 'PESOS' },
    { id: 'FACTVEN - 228', date: '25-03-2025', invoiceNumber: 'A-0001-00000078', clientName: 'CARRIZO PRUEBA', amount: 36450.00, status: 'Pending', reportType: 'PESOS' },
    { id: 'FACTVEN - 237', date: '06-05-2025', invoiceNumber: 'A-0001-00000082', clientName: 'CUATRO LEGUAS SA', amount: 3999.00, status: 'Pending', reportType: 'PESOS' },
    { id: 'FACTVEN - 233', date: '16-05-2025', invoiceNumber: 'A-0001-00000079', clientName: 'Prueba Arba', amount: 12.10, status: 'Pending', reportType: 'PESOS' },
  ];

  const filteredInvoices = useMemo(() => {
    if (!searchTerm.trim()) return mockInvoices;
    const lower = searchTerm.toLowerCase();
    return mockInvoices.filter(inv => 
      inv.id.toLowerCase().includes(lower) ||
      inv.clientName.toLowerCase().includes(lower) ||
      inv.invoiceNumber.toLowerCase().includes(lower)
    );
  }, [searchTerm, mockInvoices]);

  const isMultiClientSelected = useMemo(() => {
    const selectedInvoices = mockInvoices.filter(inv => selectedIds.has(inv.id));
    const uniqueClients = new Set(selectedInvoices.map(inv => inv.clientName));
    return uniqueClients.size > 1;
  }, [selectedIds, mockInvoices]);

  const handleAttachmentsChange = (files: AttachedFile[]) => {
    setAttachments(files);
  };

  const toggleRowSelection = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const toggleAllSelection = () => {
    if (selectedIds.size === filteredInvoices.length && filteredInvoices.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredInvoices.map(inv => inv.id)));
    }
  };

  const handleOpenModal = () => {
    if (selectedIds.size === 0) {
      setErrorModalVisible(true);
      return;
    }
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col h-full space-y-3 bg-white">
      {/* Title Header */}
      <div className="flex justify-between items-center border-b pb-2">
        <div className="flex items-center gap-2">
          {onBack && (
            <button onClick={onBack} className="text-gray-400 hover:text-gray-600 mr-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
          )}
          <h2 className="text-[#555] text-[19px] font-normal">{title}</h2>
          <button className="text-blue-400 hover:text-blue-600 border rounded-full p-1 border-[#ddd] bg-white">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          </button>
        </div>
        <div className="text-[#00c9a7] text-[15px] hover:underline cursor-pointer flex items-center gap-1">
          Formatos <span className="text-[10px]">⌵</span>
        </div>
      </div>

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
                <div className="text-[14px] text-gray-500 space-y-0.5 pt-2">
                  <p>Archivo: </p>
                  <p>Función: </p>
                  <p>Línea: </p>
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

      {/* Parameters Bar */}
      <div className="bg-[#fcfcfc] border border-[#eee] rounded p-1.5 flex flex-wrap gap-x-4 gap-y-1 items-center text-[12px]">
        <div className="flex items-center gap-1 text-[#007bff] font-medium pr-2 border-r border-[#ddd]">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" /></svg>
          <span>Parámetros 〉</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[#aaa]">Fecha Desde</span>
          <span className="bg-[#f3f3f3] border border-[#e5e5e5] px-2 py-0.5 rounded text-[#333] font-bold">01-01-2025</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[#aaa]">Fecha Hasta</span>
          <span className="bg-[#f3f3f3] border border-[#e5e5e5] px-2 py-0.5 rounded text-[#333] font-bold">31-01-2026</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[#aaa]">Tipo Documento</span>
          <span className="bg-[#f3f3f3] border border-[#e5e5e5] px-2 py-0.5 rounded text-[#333] font-bold">Factura de Venta</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[#aaa]">Empresa-Sucursal</span>
          <span className="bg-[#f3f3f3] border border-[#e5e5e5] px-2 py-0.5 rounded text-[#333] font-bold">Surfmanía S.A.</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[#aaa]">Mail enviado</span>
          <span className="bg-[#f3f3f3] border border-[#e5e5e5] px-2 py-0.5 rounded text-[#333] font-bold">Todos</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[#aaa]">Con CAE</span>
          <span className="bg-[#f3f3f3] border border-[#e5e5e5] px-2 py-0.5 rounded text-[#333] font-bold">No</span>
        </div>
      </div>

      <div className="text-[#ff0066] text-[14px] font-bold px-1">Grilla</div>

      {/* Grid Toolbar */}
      <div className="flex justify-between items-center text-[12px] px-1">
        <div className="flex items-center">
          <button className="flex items-center gap-1.5 text-[#007bff] hover:text-blue-700 px-3 border-r h-4 border-[#ddd]">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 00-2 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
            <span>Imprimir</span>
          </button>
          <button className="flex items-center gap-1.5 text-[#007bff] hover:text-blue-700 px-3 border-r h-4 border-[#ddd]">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            <span>Exportar</span>
          </button>
          <button className="flex items-center gap-1.5 text-[#007bff] hover:text-blue-700 px-3 border-r h-4 border-[#ddd]">
            <span>Obtener cae</span>
          </button>
          <button 
            onClick={handleOpenModal}
            className="flex items-center gap-1.5 text-[#007bff] hover:text-blue-700 px-3 border-r h-4 border-[#ddd]"
          >
            <span>Imprimir / enviar operaciones</span>
          </button>
          
          <div className="flex items-center border border-[#ddd] px-2 rounded-sm bg-white mx-2 h-[22px]">
            <input 
              type="text" 
              placeholder="Buscar..." 
              className="outline-none py-0.5 text-[11px] w-32 placeholder-gray-400 text-center"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="text-[#007bff] hover:text-blue-700 pl-1 border-l border-[#eee] ml-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
          </div>

          <button className="text-[#007bff] hover:text-blue-700 px-2">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
          </button>
        </div>
        <div className="flex items-center gap-4 text-[#007bff]">
          <span className="cursor-pointer">Espacio de trabajo ⌵</span>
          <span className="cursor-pointer">Alertas ⌵</span>
          <span className="cursor-pointer">Visibilidad de campos ⌵</span>
        </div>
      </div>

      <div className="flex-1 border border-[#ddd] rounded-sm overflow-hidden bg-white">
        <table className="w-full text-[13px] border-collapse">
          <thead className="bg-[#f5f7f9] border-b border-[#ddd] text-[#666]">
            <tr>
              <th className="px-2 py-1.5 w-8 border-r text-center">
                <input 
                  type="checkbox" 
                  className="w-3 h-3 cursor-pointer" 
                  onChange={toggleAllSelection}
                  checked={selectedIds.size === filteredInvoices.length && filteredInvoices.length > 0}
                />
              </th>
              <th className="px-2 py-1.5 w-10 border-r text-center"></th>
              <th className="px-3 py-1.5 border-r font-normal text-[#666] text-center">Fecha comprobante</th>
              <th className="px-3 py-1.5 border-r font-normal text-[#666] text-center">Nombre transaccion</th>
              <th className="px-3 py-1.5 border-r font-normal text-[#666] text-center">Comprobante</th>
              <th className="px-3 py-1.5 border-r font-normal text-[#666] text-center">Cliente</th>
              <th className="px-3 py-1.5 border-r font-normal text-[#666] text-center">Importe total</th>
              <th className="px-3 py-1.5 font-normal text-[#666] text-center">Moneda</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eee]">
            {filteredInvoices.length > 0 ? filteredInvoices.map((inv, idx) => {
              const isSelected = selectedIds.has(inv.id);
              return (
                <tr 
                  key={inv.id} 
                  className={`h-[28px] transition-colors ${isSelected ? 'bg-[#dbeafe]' : (idx % 2 === 0 ? 'bg-white' : 'bg-[#fcfcfc]')} hover:bg-blue-50/40`}
                >
                  <td className="px-2 py-1 border-r text-center">
                    <input 
                      type="checkbox" 
                      className="w-3 h-3 cursor-pointer" 
                      checked={isSelected}
                      onChange={() => toggleRowSelection(inv.id)}
                    />
                  </td>
                  <td className="px-2 py-1 border-r text-center text-[#888] scale-75">
                    <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  </td>
                  <td className="px-3 py-1 border-r text-[#444] text-center">{inv.date}</td>
                  <td className="px-3 py-1 border-r text-[#444] text-center">{inv.id}</td>
                  <td className="px-3 py-1 border-r text-[#444] text-center">{inv.invoiceNumber}</td>
                  <td className="px-3 py-1 border-r text-[#444] text-center">{inv.clientName}</td>
                  <td className="px-3 py-1 border-r text-[#444] text-center">{inv.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  <td className="px-3 py-1 text-[#444] text-center">{inv.reportType}</td>
                </tr>
              );
            }) : (
              <tr>
                <td colSpan={8} className="px-3 py-10 text-center text-gray-400 italic">
                  No se encontraron resultados para "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <FormPrintModal 
          attachments={attachments}
          onClose={() => setIsModalOpen(false)} 
          onAttachmentsChange={handleAttachmentsChange}
          isMultiClient={isMultiClientSelected}
        />
      )}
    </div>
  );
};
