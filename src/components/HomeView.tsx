import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  STORE_CONFIG,
  formatBRL,
  getProductById,
  getProductsByCategory,
} from '../data/catalog';
import { AppRoute } from '../types';
import { ProductArtwork } from './ProductArtwork';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  onNavigate: (route: AppRoute) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const offerProducts = PRODUCTS.filter((p) => p.isFeaturedOffer).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8);

  const heroWatch = getProductById('p-a12') || PRODUCTS[0];
  const heroPants = getProductById('p-cj-1') || PRODUCTS[1];
  const heroShorts = getProductById('p-sm-1') || PRODUCTS[2];

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-grid-bg text-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-5">
              <h1
                className="font-['Plus_Jakarta_Sans'] font-bold tracking-tight text-white leading-[1.08] text-[clamp(2rem,4.5vw,3.5rem)]"
                style={{ textWrap: 'balance' }}
              >
                Moda importada, pedido direto no WhatsApp
              </h1>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-lg">
                Camisetas, polos, shorts, calças e acessórios. Escolha no site,
                finalize em poucos passos e a loja confirma tudo com você.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'arrivals' })}
                  className="inline-flex items-center gap-2.5 min-h-[44px] pr-4 pl-1.5 py-1.5 rounded-md bg-white/10 hover:bg-white/18 border border-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="w-8 h-8 rounded bg-[#C8A23C] text-[#141715] flex items-center justify-center shrink-0">
                    <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                  </span>
                  Ver coleção
                </button>

                <a
                  href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    'Olá! Gostaria de falar com a Mateus Imports.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-md border border-white/30 hover:border-white/60 hover:bg-white/5 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  Falar com a loja
                </a>
              </div>
            </div>

            {/* Hero Showcase Collage (Responsive on Mobile & Desktop) */}
            <div className="lg:col-span-6">
              {/* Mobile/Tablet clean 3-up horizontal grid */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:hidden">
                {[heroWatch, heroPants, heroShorts].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate({ view: 'product', productId: item.id })}
                    className="group relative aspect-square rounded-lg overflow-hidden bg-white p-1.5 shadow-lg text-left"
                  >
                    <div className="w-full h-full rounded overflow-hidden">
                      <ProductArtwork product={item} compact />
                    </div>
                    <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-[#0E4D28] text-white text-[11px] font-bold tabular-nums">
                      {formatBRL(item.price)}
                    </span>
                  </button>
                ))}
              </div>

              {/* Desktop Asymmetric Tilted Editorial Collage */}
              <div className="hidden lg:block relative h-[320px]">
                {/* Card 1: Watch */}
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'product', productId: heroWatch.id })
                  }
                  className="group absolute left-2 top-10 w-[195px] h-[210px] -rotate-3 hover:rotate-0 hover:z-30 transition-transform duration-200 bg-white p-2 rounded-md shadow-2xl text-left"
                >
                  <div className="w-full h-full rounded-sm overflow-hidden">
                    <ProductArtwork product={heroWatch} />
                  </div>
                  <span className="absolute bottom-4 left-4 px-2.5 py-1 rounded bg-[#0E4D28] text-white text-xs font-bold tabular-nums shadow">
                    {formatBRL(heroWatch.price)}
                  </span>
                </button>

                {/* Card 2: Tailored Pants */}
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'product', productId: heroPants.id })
                  }
                  className="group absolute left-[185px] top-0 z-20 w-[215px] h-[235px] rotate-2 hover:rotate-0 hover:z-30 transition-transform duration-200 bg-white p-2 rounded-md shadow-2xl text-left"
                >
                  <div className="w-full h-full rounded-sm overflow-hidden">
                    <ProductArtwork product={heroPants} />
                  </div>
                  <span className="absolute bottom-4 left-4 px-2.5 py-1 rounded bg-[#0E4D28] text-white text-xs font-bold tabular-nums shadow">
                    {formatBRL(heroPants.price)}
                  </span>
                </button>

                {/* Card 3: Linen Shorts */}
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'product', productId: heroShorts.id })
                  }
                  className="group absolute right-0 top-14 z-10 w-[195px] h-[215px] rotate-6 hover:rotate-0 hover:z-30 transition-transform duration-200 bg-white p-2 rounded-md shadow-2xl text-left"
                >
                  <div className="w-full h-full rounded-sm overflow-hidden">
                    <ProductArtwork product={heroShorts} />
                  </div>
                  <span className="absolute bottom-4 left-4 px-2.5 py-1 rounded bg-[#0E4D28] text-white text-xs font-bold tabular-nums shadow">
                    {formatBRL(heroShorts.price)}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Service Info Strip */}
      <section className="bg-white border-b border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-5 sm:py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div>
              <h2 className="text-sm font-semibold text-[#141715]">
                Atendimento no WhatsApp
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                Você finaliza e confirma o pedido com a loja.
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#141715]">
                Retirada na loja
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                {STORE_CONFIG.address}
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#141715]">Entrega</h2>
              <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                Motoboy, Correios e transportadora.
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#141715]">Pagamento</h2>
              <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                PIX, cartão de débito, crédito ou dinheiro.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categorias Grid */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <h2 className="font-['Plus_Jakarta_Sans'] text-xl sm:text-2xl font-bold text-[#141715] mb-6">
          Categorias
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {CATEGORIES.map((category) => {
            const previewProduct =
              getProductById(category.previewProductId) || PRODUCTS[0];
            const count = getProductsByCategory(category.id).length;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  onNavigate({ view: 'category', categoryId: category.id })
                }
                className="group flex items-center gap-3.5 p-2.5 sm:p-3 rounded-md border border-neutral-200/90 bg-white hover:border-[#0E4D28]/40 hover:shadow-sm transition-all text-left min-h-[68px]"
              >
                <div className="w-14 h-14 rounded overflow-hidden shrink-0 border border-neutral-200">
                  <ProductArtwork product={previewProduct} compact />
                </div>
                <span className="flex-1 text-sm font-semibold text-[#141715] group-hover:text-[#0E4D28] transition-colors truncate">
                  {category.name}
                </span>
                <span className="text-xs font-medium text-neutral-400 pr-1.5 tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Em oferta */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-12">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-['Plus_Jakarta_Sans'] text-xl sm:text-2xl font-bold text-[#141715]">
            Em oferta
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'offers' })}
            className="text-sm font-semibold text-[#0E4D28] hover:underline whitespace-nowrap shrink-0 min-h-[40px] flex items-center"
          >
            Ver todos
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {offerProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(id) => onNavigate({ view: 'product', productId: id })}
            />
          ))}
        </div>
      </section>

      {/* Novidades */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-12">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-['Plus_Jakarta_Sans'] text-xl sm:text-2xl font-bold text-[#141715]">
            Novidades
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'arrivals' })}
            className="text-sm font-semibold text-[#0E4D28] hover:underline whitespace-nowrap shrink-0 min-h-[40px] flex items-center"
          >
            Ver todos
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(id) => onNavigate({ view: 'product', productId: id })}
            />
          ))}
        </div>
      </section>

      {/* Como comprar */}
      <section className="border-t border-neutral-200 bg-[#FAFAF8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12">
          <h2 className="font-['Plus_Jakarta_Sans'] text-xl sm:text-2xl font-bold text-[#141715] mb-8">
            Como comprar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10">
            <div className="flex items-start gap-4">
              <span className="font-['Plus_Jakarta_Sans'] text-3xl font-bold text-neutral-300 leading-none tabular-nums">
                1
              </span>
              <div>
                <h3 className="text-base font-bold text-[#141715]">Escolha</h3>
                <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
                  Navegue pelas categorias e adicione as peças ao carrinho.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="font-['Plus_Jakarta_Sans'] text-3xl font-bold text-neutral-300 leading-none tabular-nums">
                2
              </span>
              <div>
                <h3 className="text-base font-bold text-[#141715]">Finalize</h3>
                <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
                  Preencha entrega, seus dados e a forma de pagamento.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="font-['Plus_Jakarta_Sans'] text-3xl font-bold text-neutral-300 leading-none tabular-nums">
                3
              </span>
              <div>
                <h3 className="text-base font-bold text-[#141715]">Confirme</h3>
                <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
                  Envie o pedido pelo WhatsApp e a loja confirma com você.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom WhatsApp Help Banner */}
      <section className="hero-grid-bg text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2
                className="font-['Plus_Jakarta_Sans'] font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Dúvida de tamanho, cor ou entrega?
              </h2>
              <p className="text-sm sm:text-base text-white/80">
                Mande uma mensagem e a loja responde.
              </p>
              <div className="pt-2">
                <a
                  href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    'Olá! Tenho uma dúvida sobre tamanhos/produtos da Mateus Imports.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 min-h-[44px] pr-5 pl-1.5 py-1.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors"
                >
                  <span className="w-8 h-8 rounded bg-[#C8A23C] text-[#141715] flex items-center justify-center shrink-0">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </span>
                  Chamar no WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4 text-sm border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-10">
              <div>
                <p className="font-semibold text-white">Endereço</p>
                <p className="text-white/75 mt-0.5">{STORE_CONFIG.shortAddress}</p>
              </div>
              <div>
                <p className="font-semibold text-white">Instagram</p>
                <p className="text-white/75 mt-0.5">{STORE_CONFIG.instagram}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
