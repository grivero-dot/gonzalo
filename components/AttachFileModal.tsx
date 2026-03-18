
import React, { useState } from 'react';
import { FileBrowserModal } from './FileBrowserModal';

interface AttachFileModalProps {
  onClose: () => void;
  onAccept: (fileName: string) => void;
}

export const AttachFileModal: React.FC<AttachFileModalProps> = ({ onClose, onAccept }) => {
  const [fileName, setFileName] = useState('');
  const [showFileBrowser, setShowFileBrowser] = useState(false);

  const handleSelectFile = (name: string) => {
    setFileName(name);
    setShowFileBrowser(false);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px]" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-[600px] min-h-[300px] border border-[#ccc] shadow-2xl flex flex-col p-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Close button top right */}
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-gray-800 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header Section */}
        <div className="flex flex-col items-center mt-4 mb-10">
          <h2 className="text-[#334155] text-[24px] font-normal font-sans">Adjuntar archivo</h2>
        </div>

        {/* Form Fields Section */}
        <div className="space-y-4 px-4 flex-1">
          {/* File Selection Field */}
          <div className="flex items-center gap-6">
            <label className="text-gray-500 text-[14px] w-48 leading-tight">
              Añadir un archivo desde mi equipo
            </label>
            <div className="flex-1 flex border border-[#ccc] rounded-sm overflow-hidden h-[32px]">
              <input 
                type="text" 
                readOnly
                value={fileName}
                className="flex-1 px-2 outline-none text-[13px] text-[#333] bg-white"
                placeholder="Seleccione un archivo..."
              />
              <button 
                onClick={() => setShowFileBrowser(true)}
                className="w-8 flex items-center justify-center bg-gradient-to-b from-[#fdfdfd] to-[#e8e8e8] border-l border-[#ccc] hover:bg-[#eee] text-[#444] text-[16px] font-bold"
              >
                ...
              </button>
            </div>
          </div>
        </div>

        {/* Footer Accept Button */}
        <div className="flex justify-center mt-8 mb-4">
          <button 
            onClick={() => onAccept(fileName)}
            disabled={!fileName}
            className={`px-12 py-2.5 text-[15px] font-medium transition-colors rounded-[5px] shadow-sm ${fileName ? 'bg-[#00d09c] hover:bg-[#00bc8d] text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
          >
            Aceptar
          </button>
        </div>
      </div>

      {/* File Browser Modal Overlay */}
      {showFileBrowser && (
        <FileBrowserModal 
          onClose={() => setShowFileBrowser(false)}
          onSelectFile={handleSelectFile}
        />
      )}
    </div>
  );
};
