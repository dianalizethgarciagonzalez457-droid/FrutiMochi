import { ShoppingBag, Menu } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onOrderClick: () => void;
}

export function Navbar({ cartCount, onOrderClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Sabores', href: '#sabores' },
    { label: 'Paquetes', href: '#paquetes' },
    { label: 'Pedidos', href: '#pedidos' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-strawberry-100">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2">
          <span className="font-display text-2xl font-extrabold text-strawberry-500">MochiFruta</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-600 hover:text-strawberry-500 font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Order button */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOrderClick}
            className="relative inline-flex items-center gap-2 bg-strawberry-400 hover:bg-strawberry-500 text-white font-semibold px-5 py-2.5 rounded-full transition-all hover:scale-105 text-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Pedir</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-mango-400 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden text-slate-600"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-strawberry-100 px-6 py-4 space-y-3">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-slate-600 hover:text-strawberry-500 font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
