import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CartView } from './components/CartView';
import { CatalogView } from './components/CatalogView';
import { CheckoutView } from './components/CheckoutView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { IntroVidro } from './components/IntroVidro';
import { ProductDetailView } from './components/ProductDetailView';
import { CATEGORIES, getProductById } from './data/catalog';
import { AppRoute, CartItem, CategoryId } from './types';

const CART_STORAGE_KEY = 'mateus_imports_cart_v1';

function parseHashToRoute(hash: string): AppRoute {
  const clean = hash.replace(/^#\/?/, '');
  if (!clean || clean === 'home') return { view: 'home' };
  if (clean === 'ofertas') return { view: 'offers' };
  if (clean === 'novidades') return { view: 'arrivals' };
  if (clean === 'produtos') return { view: 'all' };
  if (clean === 'carrinho') return { view: 'cart' };
  if (clean === 'finalizar') return { view: 'checkout' };

  if (clean.startsWith('categoria/')) {
    const id = clean.slice('categoria/'.length) as CategoryId;
    if (CATEGORIES.some((c) => c.id === id)) {
      return { view: 'category', categoryId: id };
    }
  }

  if (clean.startsWith('produto/')) {
    const productId = clean.slice('produto/'.length);
    if (productId) {
      return { view: 'product', productId };
    }
  }

  if (clean.startsWith('busca/')) {
    const query = decodeURIComponent(clean.slice('busca/'.length));
    return { view: 'search', query };
  }

  return { view: 'home' };
}

function routeToHash(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '#/home';
    case 'offers':
      return '#/ofertas';
    case 'arrivals':
      return '#/novidades';
    case 'all':
      return '#/produtos';
    case 'cart':
      return '#/carrinho';
    case 'checkout':
      return '#/finalizar';
    case 'category':
      return `#/categoria/${route.categoryId}`;
    case 'product':
      return `#/produto/${route.productId}`;
    case 'search':
      return `#/busca/${encodeURIComponent(route.query)}`;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashToRoute(window.location.hash)
  );
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [toastProduct, setToastProduct] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleAddToCart = useCallback((productId: string, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, quantity }];
    });

    const product = getProductById(productId);
    if (product) {
      setToastProduct(product.name);
      setTimeout(() => {
        setToastProduct((curr) => (curr === product.name ? null : curr));
      }, 2800);
    }
  }, []);

  const handleUpdateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) => prev.filter((item) => item.productId !== productId));
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId ? { ...item, quantity } : item
        )
      );
    },
    []
  );

  const handleRemoveItem = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141715]">
      {showIntro && <IntroVidro onComplete={() => setShowIntro(false)} />}
      <Header route={route} cartCount={totalCartCount} onNavigate={navigate} />

      <main className="flex-1">
        {route.view === 'home' && <HomeView onNavigate={navigate} />}

        {(route.view === 'category' ||
          route.view === 'offers' ||
          route.view === 'arrivals' ||
          route.view === 'all' ||
          route.view === 'search') && (
          <CatalogView route={route} onNavigate={navigate} />
        )}

        {route.view === 'product' && (
          <ProductDetailView
            key={route.productId}
            productId={route.productId}
            onAddToCart={handleAddToCart}
            onNavigate={navigate}
          />
        )}

        {route.view === 'cart' && (
          <CartView
            items={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onNavigate={navigate}
          />
        )}

        {route.view === 'checkout' && (
          <CheckoutView
            items={cart}
            onClearCart={handleClearCart}
            onNavigate={navigate}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      {/* Subtle Add-to-Cart Toast */}
      {toastProduct && (
        <div
          role="status"
          className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 sm:max-w-sm bg-[#141715] text-white px-4 py-3 rounded-md shadow-xl flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Check className="w-4 h-4 text-[#C8A23C] shrink-0" />
            <span className="text-xs sm:text-sm truncate">
              <strong>{toastProduct}</strong> adicionado ao carrinho
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setToastProduct(null);
              navigate({ view: 'cart' });
            }}
            className="text-xs font-semibold text-[#C8A23C] hover:underline whitespace-nowrap shrink-0"
          >
            Ver carrinho
          </button>
        </div>
      )}
    </div>
  );
}
