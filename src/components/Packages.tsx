import { Check, Star, Gift } from 'lucide-react';
import { PACKAGES } from '@/data/products';

export function Packages({ onSelectPackage }: { onSelectPackage: (pkgId: string) => void }) {
  return (
    <section id="paquetes" className="relative py-24 px-6 bg-gradient-to-b from-cream-50 to-peach-100">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-peach-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Ahorra más
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Paquetes y promociones
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Elige un combo y disfruta más mochis por menos. Perfectos para compartir o regalar.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg, index) => (
            <div
              key={pkg.id}
              className={`relative bg-white rounded-3xl p-8 shadow-lg transition-all hover:scale-105 hover:shadow-2xl animate-slide-up flex flex-col ${
                pkg.highlight ? 'ring-2 ring-strawberry-400 ring-offset-4 ring-offset-cream-50 md:scale-105' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Badge */}
              {pkg.badge && (
                <div
                  className={`absolute -top-4 left-1/2 -translate-x-1/2 ${
                    pkg.highlight ? 'bg-strawberry-400' : 'bg-mango-400'
                  } text-white text-sm font-semibold px-5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5`}
                >
                  {pkg.highlight ? <Star className="w-3.5 h-3.5 fill-white" /> : <Gift className="w-3.5 h-3.5" />}
                  {pkg.badge}
                </div>
              )}

              {/* Name */}
              <h3 className="font-display text-2xl font-bold text-slate-800 mt-3 mb-2">{pkg.name}</h3>
              <p className="text-slate-500 text-sm mb-6">{pkg.description}</p>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="font-display text-4xl font-bold text-strawberry-500">${pkg.price}</span>
                <span className="text-lg text-slate-400 line-through">${pkg.originalPrice}</span>
                <span className="text-sm font-semibold text-grape-400 bg-grape-100 px-2 py-0.5 rounded-full">
                  Ahorra ${pkg.originalPrice - pkg.price}
                </span>
              </div>

              {/* Contents */}
              <ul className="space-y-3 mb-8 flex-grow">
                {pkg.contents.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-grape-200 flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-grape-500" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button
                onClick={() => onSelectPackage(pkg.id)}
                className={`w-full font-semibold py-3.5 rounded-full transition-all hover:shadow-lg ${
                  pkg.highlight
                    ? 'bg-strawberry-400 hover:bg-strawberry-500 text-white'
                    : 'bg-cream-100 hover:bg-cream-200 text-slate-700 border border-slate-200'
                }`}
              >
                Seleccionar paquete
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
