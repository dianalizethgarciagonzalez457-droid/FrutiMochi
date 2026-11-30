import { useState, useCallback, useMemo } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Flavors } from '@/components/Flavors';
import { Packages } from '@/components/Packages';
import { OrderForm } from '@/components/OrderForm';
import { Footer } from '@/components/Footer';
import { FLAVORS, PACKAGES } from '@/data/products';
import type { PackageInfo } from '@/data/products';

interface CartItem {
  flavorId: string;
  flavorName: string;
  quantity: number;
  price: number;
}

function App() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedPackage, setSelectedPackage] = useState<PackageInfo | null>(null);

  const cart: CartItem[] = useMemo(
    () =>
      Object.entries(quantities)
        .filter(([, qty]) => qty > 0)
        .map(([flavorId, qty]) => {
          const flavor = FLAVORS.find((f) => f.id === flavorId)!;
          return { flavorId, flavorName: flavor.name, quantity: qty, price: flavor.price };
        }),
    [quantities]
  );

  const setCart: React.Dispatch<React.SetStateAction<CartItem[]>> = useCallback((updater) => {
    setQuantities((prev) => {
      const current: CartItem[] = Object.entries(prev)
        .filter(([, qty]) => qty > 0)
        .map(([flavorId, qty]) => {
          const flavor = FLAVORS.find((f) => f.id === flavorId)!;
          return { flavorId, flavorName: flavor.name, quantity: qty, price: flavor.price };
        });
      const nextCart = typeof updater === 'function' ? updater(current) : updater;
      const next: Record<string, number> = {};
      for (const item of nextCart) {
        next[item.flavorId] = item.quantity;
      }
      return next;
    });
  }, []);

  const scrollToOrders = useCallback(() => {
    document.getElementById('pedidos')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleQuantityChange = useCallback((flavorId: string, delta: number) => {
    setQuantities((prev) => {
      const nextQty = Math.max(0, (prev[flavorId] ?? 0) + delta);
      const next = { ...prev };
      if (nextQty === 0) {
        delete next[flavorId];
      } else {
        next[flavorId] = nextQty;
      }
      return next;
    });
  }, []);

  const handleSelectPackage = useCallback(
    (pkgId: string) => {
      const pkg = PACKAGES.find((p) => p.id === pkgId);
      if (pkg) {
        setSelectedPackage(pkg);
        scrollToOrders();
      }
    },
    [scrollToOrders]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-cream-50">
      <Navbar cartCount={cartCount} onOrderClick={scrollToOrders} />
      <Hero onOrderClick={scrollToOrders} />
      <Flavors
        quantities={quantities}
        onQuantityChange={handleQuantityChange}
        onReviewOrder={scrollToOrders}
      />
      <Packages onSelectPackage={handleSelectPackage} />
      <OrderForm
        cart={cart}
        setCart={setCart}
        selectedPackage={selectedPackage}
        setSelectedPackage={setSelectedPackage}
      />
      <Footer />
    </div>
  );
}

export default App;
