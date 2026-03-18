
import React, { useState } from 'react';
import { AttachFileModal } from './AttachFileModal';

interface EmailComposeModalProps {
  onClose: () => void;
  onSend: () => void;
  isMultiClient?: boolean;
}

export const EmailComposeModal: React.FC<EmailComposeModalProps> = ({ onClose, onSend, isMultiClient = false }) => {
  const [showAttachModal, setShowAttachModal] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);

  const handleOpenAttach = () => {
    setShowAttachModal(true);
  };

  const handleAttachAccept = (fileName: string) => {
    if (fileName && !attachedFiles.includes(fileName)) {
      setAttachedFiles([...attachedFiles, fileName]);
    }
    setShowAttachModal(false);
  };

  const removeAttachment = (fileName: string) => {
    setAttachedFiles(attachedFiles.filter(f => f !== fileName));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[1px]" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-[850px] border border-[#ccc] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header Title Section */}
        <div className="py-6 flex flex-col items-center border-b border-gray-100">
          <h3 className="text-[#333] text-[20px] font-normal font-sans">Nuevo mensaje</h3>
          {isMultiClient && (
            <p className="text-[#00a38d] text-[15px] font-medium mt-1">
              *Todos los adjuntos agregados se enviaran a todos los remitentes seleccionados*
            </p>
          )}
          <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-gray-800 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Fields Section */}
        <div className="px-8 pb-4 space-y-4">
          <div className="pt-4 flex items-center">
            <span className="text-gray-500 text-[14px] w-16">De</span>
            <span className="text-gray-800 text-[14px] ml-4 font-normal">federado.finnegans@finnegans.com.ar</span>
          </div>
          
          <div className="border-t border-gray-200 pt-4">
            <span className="text-gray-800 text-[14px]">Prueba</span>
          </div>

          {/* Rich Text Editor Mockup */}
          <div className="border border-[#bbb] rounded-sm flex flex-col min-h-[400px] mt-4 shadow-sm bg-white">
            {/* Toolbar Top Menu */}
            <div className="bg-[#fcfcfc] border-b border-[#ccc] px-3 py-1 flex gap-4 text-[12px] text-[#444]">
              {['Herramientas', 'Tabla', 'Formato', 'Ver', 'Insertar', 'Editar'].map(menu => (
                <div key={menu} className="hover:bg-gray-100 px-1.5 py-0.5 cursor-pointer flex items-center gap-1 transition-colors">
                  {menu} <span className="text-[8px] mt-0.5 opacity-60">▼</span>
                </div>
              ))}
            </div>

            {/* Toolbar Icons - Enlarged Section */}
            <div className="bg-gradient-to-b from-[#fdfdfd] to-[#e8e8e8] border-b border-[#bbb] p-1.5 flex flex-wrap items-center gap-1">
              <div className="flex items-center border-r border-[#ccc] pr-1.5 mr-1.5 gap-0.5">
                <button className="h-8 px-2 bg-white border border-[#ccc] hover:bg-gray-50 rounded shadow-sm text-[13px] font-serif flex items-center gap-1"><u>A</u> <span className="text-[8px]">▼</span></button>
                <button className="h-8 px-2 bg-[#e0e0e0] border border-[#bbb] hover:bg-[#d0d0d0] rounded shadow-inner text-[13px] font-serif flex items-center gap-1"><u>A</u> <span className="text-[8px]">▼</span></button>
              </div>
              
              <div className="flex items-center border-r border-[#ccc] pr-1.5 mr-1.5 gap-0.5">
                <button className="h-8 w-8 flex items-center justify-center bg-white border border-[#ccc] hover:bg-gray-50 rounded shadow-sm text-lg">⟲</button>
                <button className="h-8 w-8 flex items-center justify-center bg-white border border-[#ccc] hover:bg-gray-50 rounded shadow-sm text-lg">⇳</button>
              </div>

              <div className="flex items-center border-r border-[#ccc] pr-1.5 mr-1.5 gap-0.5">
                <button className="h-8 w-8 flex items-center justify-center bg-white border border-[#ccc] hover:bg-gray-50 rounded shadow-sm font-bold text-[14px]">B</button>
                <button className="h-8 w-8 flex items-center justify-center bg-white border border-[#ccc] hover:bg-gray-50 rounded shadow-sm italic text-[14px]">I</button>
              </div>

              <div className="flex items-center border-r border-[#ccc] pr-1.5 mr-1.5 gap-0.5">
                <button className="h-8 w-8 flex items-center justify-center bg-white border border-[#ccc] hover:bg-gray-50 rounded shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>
                </button>
                <button className="h-8 w-8 flex items-center justify-center bg-white border border-[#ccc] hover:bg-gray-50 rounded shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                </button>
                <button className="h-8 w-8 flex items-center justify-center bg-white border border-[#ccc] hover:bg-gray-50 rounded shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 6h7M13 12h7M13 18h7" /></svg>
                </button>
              </div>

              <div className="flex items-center gap-0.5">
                <button className="h-8 px-2 flex items-center justify-center bg-white border border-[#ccc] hover:bg-gray-50 rounded shadow-sm gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
                  <span className="text-[8px]">▼</span>
                </button>
                <button className="h-8 px-2 flex items-center justify-center bg-white border border-[#ccc] hover:bg-gray-50 rounded shadow-sm gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg>
                  <span className="text-[8px]">▼</span>
                </button>
                <button className="h-8 w-8 flex items-center justify-center bg-white border border-[#ccc] hover:bg-gray-50 rounded shadow-sm ml-2">⇤</button>
                <button className="h-8 w-8 flex items-center justify-center bg-white border border-[#ccc] hover:bg-gray-50 rounded shadow-sm">⇥</button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 p-5 text-[14px] text-[#333] outline-none leading-relaxed" contentEditable spellCheck="false">
            </div>

            {/* Editor Footer */}
            <div className="bg-[#f5f5f5] border-t border-[#ccc] px-3 py-1 flex justify-between items-center text-[11px] text-[#666]">
              <span className="font-mono">p</span>
              <div className="flex items-center gap-2">
                <span>Palabras: 0</span>
                <span className="text-[12px] cursor-se-resize select-none opacity-40">▨</span>
              </div>
            </div>
          </div>
        </div>

        {/* Attachment Display Area */}
        {attachedFiles.length > 0 && (
          <div className="px-8 py-2 flex flex-wrap gap-2">
            {attachedFiles.map((file, index) => (
              <div key={index} className="flex items-center gap-2 bg-[#f4f4f4] border border-[#ddd] px-3 py-1 rounded-[2px] text-[13px] text-[#333] shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-200">
                <span className="font-bold">{file}</span>
                <button 
                  onClick={() => removeAttachment(file)}
                  className="text-gray-400 hover:text-red-500 font-bold ml-1 transition-colors"
                  title="Eliminar adjunto"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Footer Buttons */}
        <div className="p-4 bg-white flex items-center gap-4 px-8 pb-8">
          <button 
            onClick={onSend}
            className="bg-[#00cba9] hover:bg-[#00b093] text-white px-8 py-2.5 text-[14px] font-medium transition-colors rounded-[3px] shadow-sm active:scale-95 min-w-[120px]"
          >
            {isMultiClient ? 'Enviar a todos' : 'Enviar'}
          </button>
          
          <button 
            onClick={handleOpenAttach}
            className="text-gray-400 hover:text-[#00cba9] transition-all p-1.5 hover:bg-gray-50 rounded-full" 
            title="Adjuntar archivos"
          >
            <svg className="w-6 h-6 -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
          </button>

          <button className="text-[#00c9a7] text-[14px] hover:underline cursor-pointer ml-4 font-semibold tracking-wide">
            Plantillas
          </button>
        </div>
      </div>

      {/* Attachment Modal Overlay */}
      {showAttachModal && (
        <AttachFileModal 
          onClose={() => setShowAttachModal(false)} 
          onAccept={handleAttachAccept}
        />
      )}
    </div>
  );
};
