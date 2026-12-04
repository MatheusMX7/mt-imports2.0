import React, { useState } from 'react';
import { ArrowLeft, Check, ChevronDown, Minus, Plus } from 'lucide-react';
import {
  PRODUCTS,
  STORE_CONFIG,
  formatBRLFull,
  getProductById,
} from '../data/catalog';
import { AppRoute } from '../types';
import { ProductArtwork } from './ProductArtwork';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  productId: string;
  onAddToCart: (productId: string, quantity: number) => void;
  onNavigate: (route: AppRoute) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  productId,
  onAddToCart,
  onNavigate,
}) => {
  const product = getProductById(productId) || PRODUCTS[0];
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>('details');

  const isOnSale = Boolean(
    product.originalPrice && product.originalPrice > product.price
  );

  const related = PRODUCTS.filter(
    (p) => p.categoryId === product.categoryId && p.id !== product.id
  ).slice(0, 4);

  const handleAdd = () => {
    onAddToCart(product.id, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <button
        type="button"
        onClick={() => onNavigate({ view: 'home' })}
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-neutral-500 hover:text-[#141715] mb-6 min-h-[36px] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar para o início
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Product Media */}
        <div className="lg:col-span-6">
          <div className="aspect-square w-full rounded-lg overflow-hidden border border-neutral-200 bg-[#F3F2EE]">
            <ProductArtwork product={product} />
          </div>
        </div>

        {/* Contiguous Purchase Module */}
        <div className="lg:col-span-6 lg:sticky lg:top-32 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-neutral-500">
              {product.categoryLabel}
              {product.size ? ` · Tamanho ${product.size}` : ''}
            </p>
            <h1 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl font-bold text-[#141715] tracking-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 pt-1">
              <span
                className={`inline-flex items-center px-3 py-1 rounded text-base font-bold tabular-nums ${
                  isOnSale
                    ? 'bg-[#C8A23C] text-[#141715]'
                    : 'bg-[#0E4D28] text-white'
                }`}
              >
                {formatBRLFull(product.price)}
              </span>
              {isOnSale && product.originalPrice && (
                <span className="text-sm text-neutral-500 line-through tabular-nums">
                  de {formatBRLFull(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-neutral-600 leading-relaxed">
            {product.description}
          </p>

          {/* Quantity & Add to Cart */}
          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-neutral-600">
                Quantidade
              </span>
              <div className="inline-flex items-center border border-neutral-300 rounded-md bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Diminuir quantidade"
                  className="w-11 h-11 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Aumentar quantidade"
                  className="w-11 h-11 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 min-h-[48px] px-6 rounded-md bg-[#0E4D28] hover:bg-[#0A3A1E] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    Adicionado ao carrinho
                  </>
                ) : (
                  'Adicionar ao carrinho'
                )}
              </button>

              {addedFeedback && (
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'cart' })}
                  className="min-h-[48px] px-5 rounded-md border border-[#0E4D28] text-[#0E4D28] hover:bg-[#0E4D28]/5 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Ir para o carrinho
                </button>
              )}
            </div>
          </div>

          {/* 3 Clean Accordions */}
          <div className="border-t border-neutral-200 divide-y divide-neutral-200 pt-1">
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('details')}
                className="w-full py-4 flex items-center justify-between text-left text-sm font-semibold text-[#141715]"
              >
                <span>Detalhes do produto</span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${
                    openAccordion === 'details' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'details' && (
                <div className="pb-4 text-sm text-neutral-600 space-y-1.5 leading-relaxed">
                  <p>
                    <strong className="text-[#141715]">Material:</strong>{' '}
                    {product.material}
                  </p>
                  <p>
                    <strong className="text-[#141715]">Modelagem / Medida:</strong>{' '}
                    {product.fit}
                  </p>
                  <p>
                    <strong className="text-[#141715]">Disponibilidade:</strong>{' '}
                    Pronta entrega na loja
                  </p>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('delivery')}
                className="w-full py-4 flex items-center justify-between text-left text-sm font-semibold text-[#141715]"
              >
                <span>Entrega e retirada</span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${
                    openAccordion === 'delivery' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'delivery' && (
                <div className="pb-4 text-sm text-neutral-600 space-y-1.5 leading-relaxed">
                  <p>
                    <strong>Retirada na loja:</strong> Sem custo na{' '}
                    {STORE_CONFIG.address}.
                  </p>
                  <p>
                    <strong>Motoboy:</strong> Taxa fixa de R$ 5,00 na cidade.
                  </p>
                  <p>
                    <strong>Correios e Transportadora:</strong> Calculado e
                    confirmado diretamente no WhatsApp.
                  </p>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('payment')}
                className="w-full py-4 flex items-center justify-between text-left text-sm font-semibold text-[#141715]"
              >
                <span>Pagamento</span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${
                    openAccordion === 'payment' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'payment' && (
                <div className="pb-4 text-sm text-neutral-600 leading-relaxed">
                  Aceitamos PIX, cartão de crédito, cartão de débito ou dinheiro
                  na retirada/entrega.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Items */}
      {related.length > 0 && (
        <section className="mt-14 pt-10 border-t border-neutral-200">
          <h2 className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#141715] mb-6">
            Mais em {product.categoryLabel}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onSelect={(id) => onNavigate({ view: 'product', productId: id })}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
