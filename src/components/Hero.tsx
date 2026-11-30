import { ShoppingBag, ChevronDown } from 'lucide-react';
import { MochiStrawberry, MochiMango, MochiPeach, MochiGrapes } from './MochiIllustrations';

export function Hero({ onOrderClick }: { onOrderClick: () => void }) {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-cream-100 via-strawberry-100 to-cream-50">
      {/* Floating background mochis */}
      <MochiStrawberry className="absolute top-16 left-[8%] w-24 h-24 opacity-30 animate-float-slow hidden md:block" />
      <MochiMango className="absolute top-40 right-[10%] w-20 h-20 opacity-25 animate-float hidden md:block" />
      <MochiPeach className="absolute bottom-32 left-[6%] w-28 h-28 opacity-20 animate-float-delayed hidden md:block" />
      <MochiGrapes className="absolute bottom-20 right-[8%] w-24 h-24 opacity-25 animate-float-slow hidden md:block" />
      <MochiMango className="absolute top-1/2 left-[3%] w-16 h-16 opacity-20 animate-float hidden lg:block" />
      <MochiStrawberry className="absolute top-1/3 right-[3%] w-16 h-16 opacity-20 animate-float-delayed hidden lg:block" />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto pt-20 pb-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-5 py-2 mb-8 animate-pop-in">
          <span className="w-2 h-2 rounded-full bg-strawberry-400 animate-pulse" />
          <span className="text-sm font-medium text-strawberry-600">Hecho con fruta natural</span>
        </div>

        {/* Main illustration */}
        <div className="flex justify-center items-end gap-2 md:gap-6 mb-8">
          <MochiStrawberry className="w-20 h-20 md:w-32 md:h-32 animate-float drop-shadow-lg" />
          <MochiMango className="w-24 h-24 md:w-36 md:h-36 animate-float-delayed drop-shadow-lg -mb-2" />
          <MochiPeach className="w-20 h-20 md:w-32 md:h-32 animate-float-slow drop-shadow-lg" />
          <MochiGrapes className="w-24 h-24 md:w-36 md:h-36 animate-float drop-shadow-lg -mb-2" />
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-extrabold text-strawberry-500 mb-4 animate-slide-up">
          MochiFruta
        </h1>
        <p className="text-lg md:text-2xl text-slate-700 font-medium mb-2 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          Mochis artesanales con sabores frutales
        </p>
        <p className="text-base md:text-lg text-slate-500 mb-10 max-w-xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Suaves, cremosos y llenos de fruta real. Elige tus sabores favoritos y recíbelos en la puerta de tu casa.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <button
            onClick={onOrderClick}
            className="group inline-flex items-center justify-center gap-2 bg-strawberry-400 hover:bg-strawberry-500 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 hover:shadow-xl shadow-lg shadow-strawberry-200"
          >
            <ShoppingBag className="w-5 h-5" />
            Hacer pedido ahora
          </button>
          <a
            href="#sabores"
            className="inline-flex items-center justify-center gap-2 bg-white/70 backdrop-blur-sm hover:bg-white text-slate-700 font-semibold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 border border-strawberry-200"
          >
            Ver sabores
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#sabores" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-strawberry-400 animate-bounce">
        <ChevronDown className="w-8 h-8" />
      </a>
    </section>
  );
}
