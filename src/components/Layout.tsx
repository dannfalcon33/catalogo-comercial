import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, PackageOpen, ChevronRight } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';
import { catalog } from '../data/catalog';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900 border border-slate-200">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 w-full h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-10">
        <div className="flex items-center gap-3 w-full justify-between md:justify-start">
          <Link to="/" className="flex items-center gap-3 group" onClick={closeMenu}>
            <div className="w-10 h-10 bg-blue-800 rounded-lg flex items-center justify-center text-white font-bold transition-transform group-hover:scale-105">
              YS
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-800 uppercase italic">
              Yoshua Soto
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="p-2 text-slate-600 rounded-md hover:text-blue-800 hover:bg-slate-100 focus:outline-none transition-colors"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Abrir menú principal</span>
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <Link 
            to="/" 
            className={`text-sm font-bold transition-colors ${location.pathname === '/' ? 'text-blue-800 border-b-2 border-blue-800 pb-1' : 'text-slate-500 hover:text-blue-800'}`}
          >
            CATÁLOGO
          </Link>
          <div className="relative group">
            <button className="text-sm font-bold text-slate-500 hover:text-blue-800 transition-colors focus:outline-none">
              CATEGORÍAS
            </button>
            <div className="absolute right-0 w-56 pt-6 mt-0 transition-opacity opacity-0 invisible group-hover:visible group-hover:opacity-100">
              <div className="py-2 bg-white border border-slate-200 rounded-lg shadow-xl shadow-slate-200/50">
                {catalog.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/categoria/${cat.id}`}
                    className="flex items-center px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-800 transition-colors gap-2"
                  >
                    <cat.icon size={16} className="text-blue-600" />
                    {cat.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-900/50 z-50 md:hidden transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMenu}
      ></div>

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white shadow-2xl z-50 md:hidden flex flex-col transition-transform duration-300 ease-in-out transform ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end p-4 border-b border-slate-100">
          <button
            onClick={closeMenu}
            className="p-2 text-slate-600 rounded-md hover:text-blue-800 hover:bg-slate-100 focus:outline-none transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="px-4 py-6 space-y-4 overflow-y-auto flex-1">
          <Link
            to="/"
            onClick={closeMenu}
            className={`block px-4 py-3 text-base font-bold rounded-md transition-all duration-300 origin-top transform ${
              isMenuOpen ? 'scale-y-100 opacity-100 delay-100' : 'scale-y-0 opacity-0'
            } ${location.pathname === '/' ? 'bg-blue-50 text-blue-800' : 'text-slate-600 hover:bg-slate-50 hover:text-blue-800'}`}
          >
            CATÁLOGO
          </Link>
          
          <div className={`transition-all duration-300 origin-top transform ${
              isMenuOpen ? 'scale-y-100 opacity-100 delay-200' : 'scale-y-0 opacity-0'
            }`}>
            <p className="px-4 pb-2 text-xs font-bold tracking-wider text-slate-400 uppercase">CATEGORÍAS</p>
            <div className="mt-1 space-y-1">
              {catalog.map((cat, idx) => (
                <Link
                  key={cat.id}
                  to={`/categoria/${cat.id}`}
                  onClick={closeMenu}
                  className={`flex items-center gap-3 px-4 py-3 text-base font-bold rounded-md transition-all duration-300 origin-top transform ${
                    isMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
                  } ${location.pathname === `/categoria/${cat.id}` ? 'bg-blue-50 text-blue-800' : 'text-slate-600 hover:bg-slate-50 hover:text-blue-800'}`}
                  style={{ transitionDelay: isMenuOpen ? `${150 + idx * 50}ms` : '0ms' }}
                >
                  <cat.icon size={20} className={location.pathname === `/categoria/${cat.id}` ? 'text-blue-800' : 'text-slate-400'} />
                  <span>{cat.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-auto bg-slate-800 text-white flex flex-col md:flex-row items-center justify-between px-4 md:px-10 py-4 md:h-12 text-[10px] tracking-widest uppercase border-t border-slate-700">
        <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6 opacity-60 font-medium mb-4 md:mb-0">
          <span>Actualizado: Hoy 08:30 AM</span>
          <span>Stock: Sincronizado</span>
          <span>Servicio: Disponible</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-400 rounded-full"></span>
          <span>Conexión Segura</span>
        </div>
      </footer>

      {/* Global WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
}
