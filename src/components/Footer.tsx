import { Instagram, Facebook, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-800 text-slate-300 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold text-strawberry-300 mb-3">MochiFruta</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Mochis artesanales con sabores frutales naturales. Hechos con amor y fruta fresca en cada bocado.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-slate-200 mb-3">Explora</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#inicio" className="hover:text-strawberry-300 transition-colors">Inicio</a></li>
              <li><a href="#sabores" className="hover:text-strawberry-300 transition-colors">Sabores</a></li>
              <li><a href="#paquetes" className="hover:text-strawberry-300 transition-colors">Paquetes</a></li>
              <li><a href="#pedidos" className="hover:text-strawberry-300 transition-colors">Pedidos</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-slate-200 mb-3">Síguenos</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-700 hover:bg-strawberry-400 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-700 hover:bg-sky-400 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-slate-400 mt-4">contacto@mochifruta.mx</p>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-6 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
          <span>Hecho con</span>
          <Heart className="w-4 h-4 text-strawberry-400 fill-strawberry-400" />
          <span>para los amantes de los mochis · {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
