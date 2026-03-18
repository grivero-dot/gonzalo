
import React, { useState } from 'react';

interface FileBrowserModalProps {
  onClose: () => void;
  onSelectFile: (fileName: string) => void;
}

export const FileBrowserModal: React.FC<FileBrowserModalProps> = ({ onClose, onSelectFile }) => {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const sidebarItems = [
    { icon: '🕒', label: 'Recientes' },
    { icon: '⭐', label: 'Favoritos' },
    { icon: '🏠', label: 'Carpeta personal' },
    { icon: '🖥️', label: 'Escritorio' },
    { icon: '📥', label: 'Descargas' },
    { icon: '📄', label: 'Documentos' },
    { icon: '🖼️', label: 'Imágenes', active: true },
  ];

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      
      <div className="relative bg-[#f6f5f4] w-full max-w-[900px] h-[550px] border border-[#ccc] shadow-2xl flex flex-col rounded-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header / Title Bar */}
        <div className="h-12 bg-[#f6f5f4] border-b border-[#ddd] flex items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <div className="flex gap-1">
              <button className="p-1.5 hover:bg-gray-200 rounded text-gray-600">←</button>
              <button className="p-1.5 hover:bg-gray-200 rounded text-gray-600">→</button>
            </div>
            <div className="flex items-center bg-white border border-[#ccc] rounded px-3 py-1 text-[13px] text-gray-700 min-w-[250px]">
              <span className="opacity-50 mr-2">🏠</span>
              <span>Carpeta personal</span>
              <span className="mx-2 text-gray-400">/</span>
              <span className="bg-[#ff4d4d] text-white px-2 py-0.5 rounded-sm text-[11px]">Imágenes</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="p-1.5 hover:bg-gray-200 rounded text-gray-600">🔍</button>
            <button className="p-1.5 hover:bg-gray-200 rounded text-gray-600">⊞</button>
            <button className="p-1.5 hover:bg-gray-200 rounded text-gray-600">☰</button>
            <div className="w-[1px] h-4 bg-gray-300 mx-1"></div>
            <button onClick={onClose} className="p-1.5 hover:bg-red-500 hover:text-white rounded text-gray-600 transition-colors">✕</button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-56 bg-[#f6f5f4] border-r border-[#ddd] py-2 overflow-y-auto">
            {sidebarItems.map((item, idx) => (
              <div 
                key={idx} 
                className={`px-4 py-2 flex items-center gap-3 text-[13px] cursor-pointer transition-colors ${item.active ? 'bg-[#ff4d4d] text-white' : 'text-gray-700 hover:bg-gray-200'}`}
              >
                <span className="text-[16px]">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          {/* File Grid */}
          <div className="flex-1 bg-white p-4 overflow-y-auto">
            <div className="grid grid-cols-1">
              <div className="flex items-center border-b border-gray-100 pb-2 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <div className="flex-[4]">Nombre</div>
                <div className="flex-[1]">Tamaño</div>
                <div className="flex-[2]">Modificación</div>
              </div>

              {/* Only one selectable file as requested */}
              <div 
                onClick={() => setSelectedFile('prueba.png')}
                onDoubleClick={() => onSelectFile('prueba.png')}
                className={`flex items-center py-2 px-2 text-[13px] cursor-pointer rounded transition-colors ${selectedFile === 'prueba.png' ? 'bg-blue-100' : 'hover:bg-gray-50'}`}
              >
                <div className="flex-[4] flex items-center gap-3">
                  <span className="text-blue-400 text-lg">🖼️</span>
                  <span className="text-gray-800">prueba.png</span>
                </div>
                <div className="flex-[1] text-gray-500">202 bytes</div>
                <div className="flex-[2] text-gray-500">12:33</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="h-14 bg-[#f6f5f4] border-t border-[#ddd] flex items-center justify-end px-4 gap-3">
          <button 
            onClick={onClose}
            className="px-6 py-1.5 border border-[#ccc] bg-white hover:bg-gray-50 rounded text-[13px] text-gray-700 transition-colors"
          >
            Cancelar
          </button>
          <button 
            disabled={!selectedFile}
            onClick={() => selectedFile && onSelectFile(selectedFile)}
            className={`px-8 py-1.5 rounded text-[13px] font-medium transition-colors ${selectedFile ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
          >
            Abrir
          </button>
        </div>
      </div>
    </div>
  );
};
