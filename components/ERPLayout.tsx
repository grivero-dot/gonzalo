
import React, { useState } from 'react';

interface ERPLayoutProps {
  children: React.ReactNode;
  onVentasClick?: () => void;
  currentView?: string;
}

export const ERPLayout: React.FC<ERPLayoutProps> = ({ children, onVentasClick, currentView }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [gestionEmpresarialOpen, setGestionEmpresarialOpen] = useState(true);

  const menuItems = [
    { id: 'inicio', label: 'Inicio', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'novedades', label: 'Novedades', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { id: 'favoritos', label: 'Favoritos', icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' },
    { id: 'aplicaciones', label: 'Aplicaciones', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z', hasChevron: true },
  ];

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-white">
      {/* Top Header */}
      <header className="h-12 border-b border-gray-200 flex items-center justify-between px-4 shrink-0 bg-white z-20">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 hover:bg-gray-100 rounded text-gray-500"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="flex items-center gap-1 cursor-pointer">
            <span className="text-[#1a73e8] font-bold text-lg flex items-center gap-1">
              <span className="bg-[#1a73e8] p-0.5 rounded-sm">
                 <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                   <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                 </svg>
              </span>
              Finnegans<span className="text-gray-900">GO</span>
            </span>
            <svg className="w-3 h-3 text-gray-400 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <div className="flex-1 max-w-lg mx-8 relative">
          <input 
            type="text" 
            placeholder="Buscar..."
            className="w-full h-8 border border-[#4dd0e1] rounded pl-8 pr-4 text-sm outline-none focus:ring-1 focus:ring-[#4dd0e1]"
          />
          <svg className="w-4 h-4 text-[#4dd0e1] absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <button className="text-gray-400 hover:text-gray-600">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            </button>
            <button className="text-gray-400 hover:text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
            </button>
            <div className="relative">
              <button className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              </button>
              <span className="absolute -top-1 -right-1 bg-[#ff4081] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">1</span>
            </div>
          </div>
          <div className="w-[1px] h-8 bg-gray-200 mx-2"></div>
          <div className="flex flex-col items-end leading-tight mr-2">
            <span className="text-[11px] font-bold text-gray-800">Comercializadoras</span>
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-gray-500">Empresa</span>
              <svg className="w-2.5 h-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
          <div className="flex flex-col items-end leading-tight">
            <span className="text-[12px] font-normal text-gray-800 tracking-wider">COMERCIALER</span>
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-gray-500">Espacio de trabajo</span>
              <svg className="w-2.5 h-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <aside 
          className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 shrink-0 ${sidebarOpen ? 'w-64' : 'w-0 overflow-hidden'}`}
        >
          {/* User Profile Info */}
          <div className="p-4 border-b border-gray-100 flex items-center gap-3 group cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#009688] flex items-center justify-center text-white font-medium text-sm">
              UI
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium text-gray-800 truncate">Usuario invitado</div>
            </div>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          <div className="flex-1 overflow-y-auto py-2">
            {menuItems.map((item) => (
              <div key={item.id} className="px-2 py-0.5">
                <button className="w-full flex items-center gap-3 px-3 py-2 text-[14px] text-gray-600 hover:bg-gray-100 rounded transition-colors group">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                  </svg>
                  <span className="flex-1 text-left font-normal">{item.label}</span>
                  {item.hasChevron && (
                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </button>
              </div>
            ))}

            {/* Gestión Empresarial - Collapsible Section */}
            <div className="px-2 py-0.5 mt-1">
              <button 
                onClick={() => setGestionEmpresarialOpen(!gestionEmpresarialOpen)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-[14px] rounded transition-colors group ${gestionEmpresarialOpen ? 'text-gray-800 font-medium' : 'text-gray-600'}`}
              >
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="flex-1 text-left">Gestión Empresarial</span>
                <svg className={`w-3 h-3 text-gray-400 transition-transform ${gestionEmpresarialOpen ? 'rotate-0' : '-rotate-90'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {gestionEmpresarialOpen && (
                <div className="mt-1 flex flex-col">
                  {/* El botón de Ventas magenta que señala el usuario */}
                  <button 
                    onClick={onVentasClick}
                    className={`px-10 py-2.5 text-[14px] text-left transition-colors font-normal active:scale-[0.98] ${currentView === 'ventas-dashboard' ? 'bg-[#9c27b0] text-white hover:bg-[#8e24a1]' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    Ventas
                  </button>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto bg-[#f0f2f5] p-4">
          <div className="max-w-[1600px] mx-auto h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
