import { Plus, Minus, ShoppingBag, Sparkles } from 'lucide-react';
import { FLAVORS } from '@/data/products';
import { MochiIllustration } from './MochiIllustrations';

interface FlavorsProps {
  quantities: Record<string, number>;
  onQuantityChange: (flavorId: string, delta: number) => void;
  onReviewOrder: () => void;
}

export function Flavors({ quantities, onQuantityChange, onReviewOrder }: FlavorsProps) {
  const totalPieces = FLAVORS.reduce((sum, f) => sum + (quantities[f.id] ?? 0), 0);
  const totalPrice = FLAVORS.reduce((sum, f) => sum + (quantities[f.id] ?? 0) * f.price, 0);

  return (
    <section id="sabores" className="relative py-24 px-6 bg-cream-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-mango-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Nuestro menú
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Arma tu caja de mochis
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Cada mochi está hecho a mano con fruta natural y masa de arroz suave. Suma o resta piezas de cada sabor y mira tu total en tiempo real.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FLAVORS.map((flavor, index) => {
            const qty = quantities[flavor.id] ?? 0;
            const isActive = qty > 0;
            return (
              <div
                key={flavor.id}
                className={`group relative ${flavor.bgColor} rounded-3xl p-8 text-center transition-all duration-300 animate-slide-up ${
                  isActive ? 'ring-2 ring-offset-2 ring-offset-cream-50 shadow-xl scale-[1.02]' : 'hover:scale-105 hover:shadow-xl'
                } ${isActive ? flavor.accent.replace('bg-', 'ring-') : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Illustration */}
                <div className="relative mb-6">
                  <div className={`absolute inset-0 ${flavor.accent} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`} />
                  <MochiIllustration
                    flavor={flavor.id}
                    className="w-28 h-28 mx-auto relative z-10 transition-transform group-hover:scale-110 group-hover:rotate-6"
                  />
                  {isActive && (
                    <span className="absolute top-0 right-6 z-20 bg-white text-slate-800 font-display font-bold text-sm w-7 h-7 rounded-full shadow-md flex items-center justify-center animate-pop-in">
                      {qty}
                    </span>
                  )}
                </div>

                {/* Info */}
                <h3 className="font-display text-2xl font-bold text-slate-800 mb-2">{flavor.name}</h3>
                <p className="text-sm text-slate-600 mb-3 leading-relaxed">{flavor.longDescription}</p>
                <div className="flex items-center justify-center gap-2 mb-5">
                  <span className="text-2xl font-bold text-slate-800">${flavor.price}</span>
                  <span className="text-sm text-slate-500">MXN c/u</span>
                </div>

                {/* Counter */}
                <div className="flex items-center justify-between bg-white/70 backdrop-blur-sm rounded-full p-1.5 shadow-sm">
                  <button
                    type="button"
                    onClick={() => onQuantityChange(flavor.id, -1)}
                    disabled={qty === 0}
                    aria-label={`Quitar una pieza de ${flavor.name}`}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      qty > 0
                        ? `${flavor.accent} text-white hover:opacity-90 active:scale-90`
                        : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                    }`}
                  >
                    <Minus className="w-4 h-4" strokeWidth={3} />
                  </button>
                  <span
                    key={qty}
                    className={`font-display text-xl font-bold w-12 text-center ${isActive ? 'text-slate-800 animate-pop-in' : 'text-slate-300'}`}
                  >
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => onQuantityChange(flavor.id, 1)}
                    aria-label={`Agregar una pieza de ${flavor.name}`}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-90 ${flavor.accent} text-white hover:opacity-90 shadow-md`}
                  >
                    <Plus className="w-4 h-4" strokeWidth={3} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live totals bar */}
        <div
          className={`sticky bottom-6 z-30 mt-12 transition-all duration-500 ${
            totalPieces > 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
          }`}
        >
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl shadow-slate-300/50 ring-1 ring-slate-100 p-4 md:p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-full bg-strawberry-100 flex items-center justify-center flex-shrink-0">
                <ShoppingBag className="w-6 h-6 text-strawberry-400" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-400 uppercase tracking-wide font-semibold">Tu caja</p>
                <p className="font-display text-lg font-bold text-slate-800 leading-tight truncate">
                  {totalPieces} {totalPieces === 1 ? 'pieza' : 'piezas'}
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400">
              <Sparkles className="w-4 h-4 text-mango-400" />
              <span>Total en tiempo real</span>
            </div>

            <div className="flex items-center gap-4 flex-shrink-0">
              <div className="text-right">
                <p className="text-xs text-slate-400">Total</p>
                <p className="font-display text-2xl font-bold text-strawberry-500 leading-none">${totalPrice}</p>
              </div>
              <button
                type="button"
                onClick={onReviewOrder}
                className="bg-strawberry-400 hover:bg-strawberry-500 text-white font-semibold px-5 md:px-6 py-3 rounded-full transition-all hover:scale-105 hover:shadow-lg shadow-md shadow-strawberry-200 whitespace-nowrap"
              >
                Revisar pedido
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
