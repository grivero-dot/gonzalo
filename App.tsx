
import React, { useState } from 'react';
import { ERPLayout } from './components/ERPLayout';
import { BatchInvoicingView } from './components/BatchInvoicingView';
import { VentasDashboardView } from './components/VentasDashboardView';
import { FormPrintingView } from './components/FormPrintingView';
import { DesignSpecSidebar } from './components/DesignSpecSidebar';

type ViewType = 'ventas-dashboard' | 'batch-invoicing' | 'form-printing';

const App: React.FC = () => {
  const [isDesignSidebarOpen, setIsDesignSidebarOpen] = useState(true);
  const [currentView, setCurrentView] = useState<ViewType>('ventas-dashboard');
  const [isVentasOptionsOpen, setIsVentasOptionsOpen] = useState(true);

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
    // Si navegamos a una vista específica, no necesariamente colapsamos el dashboard, 
    // pero si volvemos a 'ventas-dashboard', el estado se mantiene.
  };

  const toggleVentasOptions = () => {
    setIsVentasOptionsOpen(!isVentasOptionsOpen);
    // Si estamos en otra vista y tocamos Ventas, volvemos al dashboard y alternamos
    if (currentView !== 'ventas-dashboard') {
      setCurrentView('ventas-dashboard');
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden font-sans">
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <ERPLayout onVentasClick={toggleVentasOptions} currentView={currentView}>
          {currentView === 'ventas-dashboard' && (
            <VentasDashboardView 
              onNavigate={handleNavigate} 
              isOpen={isVentasOptionsOpen}
              onToggle={toggleVentasOptions}
            />
          )}
          
          {currentView === 'batch-invoicing' && (
            <div className="animate-in slide-in-from-right-4 duration-300 h-full">
              <BatchInvoicingView 
                title="Administración de facturación por lote - General (default)" 
                onBack={() => setCurrentView('ventas-dashboard')} 
              />
            </div>
          )}

          {currentView === 'form-printing' && (
            <div className="animate-in slide-in-from-right-4 duration-300 h-full">
              <FormPrintingView 
                onBack={() => setCurrentView('ventas-dashboard')}
              />
            </div>
          )}
        </ERPLayout>
        
        {/* Toggle Button for Design Specs */}
        <button 
          onClick={() => setIsDesignSidebarOpen(!isDesignSidebarOpen)}
          className="absolute bottom-4 right-4 bg-[#1a73e8] text-white px-5 py-2.5 rounded-full shadow-lg hover:bg-blue-700 transition-all z-50 flex items-center gap-2 text-sm font-medium"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {isDesignSidebarOpen ? 'Ocultar Propuesta' : 'Ver Propuesta de Diseño'}
        </button>
      </div>

      {isDesignSidebarOpen && (
        <div className="w-80 h-full border-l bg-white shadow-xl overflow-y-auto shrink-0 z-30">
          <DesignSpecSidebar onClose={() => setIsDesignSidebarOpen(false)} />
        </div>
      )}
    </div>
  );
};

export default App;
