import { useState } from 'react';
import { ShoppingBag, Plus, Minus, Trash2, CheckCircle2, Loader2, X } from 'lucide-react';
import { FLAVORS, PACKAGES } from '@/data/products';
import type { PackageInfo } from '@/data/products';
import { MochiIllustration } from './MochiIllustrations';
import { supabase } from '@/lib/supabase';

interface CartItem {
  flavorId: string;
  flavorName: string;
  quantity: number;
  price: number;
}

interface OrderFormProps {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  selectedPackage: PackageInfo | null;
  setSelectedPackage: React.Dispatch<React.SetStateAction<PackageInfo | null>>;
}

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

export function OrderForm({ cart, setCart, selectedPackage, setSelectedPackage }: OrderFormProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const packageTotal = selectedPackage?.price ?? 0;
  const grandTotal = cartTotal + packageTotal;

  const updateQuantity = (flavorId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.flavorId === flavorId ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (flavorId: string) => {
    setCart((prev) => prev.filter((item) => item.flavorId !== flavorId));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (cart.length === 0 && !selectedPackage) {
      setErrorMsg('Agrega al menos un mochi o selecciona un paquete para hacer tu pedido.');
      setSubmitState('error');
      return;
    }
    if (!customerName.trim() || !phone.trim()) {
      setErrorMsg('Por favor completa tu nombre y teléfono.');
      setSubmitState('error');
      return;
    }

    setSubmitState('loading');
    setErrorMsg('');

    const items = [
      ...cart.map((item) => ({
        flavor: item.flavorName,
        quantity: item.quantity,
        price: item.price,
      })),
      ...(selectedPackage
        ? [{ flavor: `Paquete: ${selectedPackage.name}`, quantity: 1, price: selectedPackage.price }]
        : []),
    ];

    try {
      const { error } = await supabase.from('orders').insert({
        customer_name: customerName.trim(),
        phone: phone.trim(),
        email: email.trim() || null,
        address: address.trim() || null,
        items: items,
        package_id: selectedPackage?.id ?? null,
        total: grandTotal,
        notes: notes.trim() || null,
      });

      if (error) throw error;

      setSubmitState('success');
      setCart([]);
      setSelectedPackage(null);
      setCustomerName('');
      setPhone('');
      setEmail('');
      setAddress('');
      setNotes('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Ocurrió un error al enviar tu pedido. Inténtalo de nuevo.');
      setSubmitState('error');
    }
  };

  return (
    <section id="pedidos" className="relative py-24 px-6 bg-gradient-to-b from-peach-100 to-sky-100">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-sky-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Haz tu pedido
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Completa tu orden
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Revisa tu selección, llena tus datos y envía tu pedido. Nos pondremos en contacto contigo para coordinar la entrega.
          </p>
        </div>

        {submitState === 'success' ? (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center animate-pop-in max-w-xl mx-auto">
            <div className="w-20 h-20 bg-grape-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-grape-500" />
            </div>
            <h3 className="font-display text-3xl font-bold text-slate-800 mb-3">¡Pedido enviado!</h3>
            <p className="text-slate-500 text-lg mb-8">
              Gracias por tu compra. Pronto nos comunicaremos contigo para confirmar tu pedido y coordinar la entrega.
            </p>
            <button
              onClick={() => setSubmitState('idle')}
              className="bg-strawberry-400 hover:bg-strawberry-500 text-white font-semibold px-8 py-3 rounded-full transition-all hover:scale-105"
            >
              Hacer otro pedido
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Cart summary */}
            <div className="bg-white rounded-3xl shadow-lg p-6 md:p-8">
              <h3 className="font-display text-xl font-bold text-slate-800 mb-5 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-strawberry-400" />
                Tu pedido
              </h3>

              {/* Selected package */}
              {selectedPackage && (
                <div className="bg-mango-100 rounded-2xl p-4 mb-4 relative">
                  <button
                    type="button"
                    onClick={() => setSelectedPackage(null)}
                    className="absolute top-3 right-3 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <p className="font-semibold text-slate-800 text-sm">{selectedPackage.name}</p>
                  <p className="text-xs text-slate-500 mb-2">{selectedPackage.description}</p>
                  <p className="font-bold text-strawberry-500">${selectedPackage.price} MXN</p>
                </div>
              )}

              {/* Cart items */}
              {cart.length === 0 && !selectedPackage ? (
                <div className="text-center py-10 text-slate-400">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-40" />
                  <p className="text-sm">Tu pedido está vacío. ¡Agrega algunos sabores o un paquete!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => {
                    const flavor = FLAVORS.find((f) => f.id === item.flavorId);
                    return (
                      <div key={item.flavorId} className="flex items-center gap-3 bg-cream-50 rounded-2xl p-3">
                        {flavor && (
                          <MochiIllustration flavor={item.flavorId} className="w-12 h-12 flex-shrink-0" />
                        )}
                        <div className="flex-grow min-w-0">
                          <p className="font-semibold text-slate-800 text-sm">{item.flavorName}</p>
                          <p className="text-xs text-slate-500">${item.price} c/u</p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.flavorId, -1)}
                            className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5 text-slate-600" />
                          </button>
                          <span className="font-semibold text-slate-800 w-6 text-center">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.flavorId, 1)}
                            className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5 text-slate-600" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.flavorId)}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-slate-300 hover:text-strawberry-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Total */}
              {(cart.length > 0 || selectedPackage) && (
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <div className="flex justify-between items-center mb-2 text-sm text-slate-500">
                    <span>Subtotal individual</span>
                    <span>${cartTotal} MXN</span>
                  </div>
                  {selectedPackage && (
                    <div className="flex justify-between items-center mb-2 text-sm text-slate-500">
                      <span>Paquete</span>
                      <span>${packageTotal} MXN</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center text-lg font-bold text-slate-800">
                    <span>Total</span>
                    <span className="text-strawberry-500 font-display text-2xl">${grandTotal} MXN</span>
                  </div>
                </div>
              )}
            </div>

            {/* Customer info */}
            <div className="bg-white rounded-3xl shadow-lg p-6 md:p-8">
              <h3 className="font-display text-xl font-bold text-slate-800 mb-5">Tus datos</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Nombre completo <span className="text-strawberry-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Ana García"
                    className="w-full bg-cream-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-strawberry-300 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Teléfono <span className="text-strawberry-400">*</span>
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej. 55 1234 5678"
                    className="w-full bg-cream-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-strawberry-300 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Correo electrónico <span className="text-slate-400 text-xs">(opcional)</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ej. ana@correo.com"
                    className="w-full bg-cream-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-strawberry-300 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Dirección de entrega <span className="text-slate-400 text-xs">(opcional)</span>
                  </label>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Calle, número, colonia, ciudad..."
                    rows={2}
                    className="w-full bg-cream-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-strawberry-300 focus:border-transparent transition-all resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Notas <span className="text-slate-400 text-xs">(opcional)</span>
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Instrucciones especiales, horario preferido, etc."
                    rows={2}
                    className="w-full bg-cream-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-strawberry-300 focus:border-transparent transition-all resize-none"
                  />
                </div>
              </div>

              {submitState === 'error' && (
                <div className="mt-4 bg-strawberry-100 border border-strawberry-200 text-strawberry-600 text-sm rounded-xl px-4 py-3">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitState === 'loading'}
                className="w-full mt-6 bg-strawberry-400 hover:bg-strawberry-500 disabled:opacity-60 text-white font-semibold py-4 rounded-full text-lg transition-all hover:scale-[1.02] hover:shadow-xl shadow-lg shadow-strawberry-200 flex items-center justify-center gap-2"
              >
                {submitState === 'loading' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    Enviar pedido
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
