import React from 'react';
import { formatBRL, formatBRLFull } from '../data/catalog';
import { Product } from '../types';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  onSelect: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const isOnSale = Boolean(product.originalPrice && product.originalPrice > product.price);

  return (
    <button
      type="button"
      onClick={() => onSelect(product.id)}
      className="group text-left flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4D28] rounded-md"
    >
      {/* Image Box */}
      <div className="relative w-full aspect-square rounded-md overflow-hidden border border-neutral-200/80 bg-[#F3F2EE] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md">
        <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
          <ProductArtwork product={product} />
        </div>

        {/* Crisp Bottom-Left Price Tag */}
        <div
          className={`absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded text-xs font-bold tabular-nums shadow-sm ${
            isOnSale
              ? 'bg-[#C8A23C] text-[#141715]'
              : 'bg-[#0E4D28] text-white'
          }`}
        >
          {isOnSale ? formatBRLFull(product.price) : formatBRL(product.price)}
        </div>
      </div>

      {/* Product Info */}
      <div className="pt-2.5 px-0.5 flex flex-col gap-0.5">
        <h3 className="text-[15px] font-semibold text-[#141715] leading-snug group-hover:text-[#0E4D28] transition-colors line-clamp-1">
          {product.name}
        </h3>
        {isOnSale && product.originalPrice ? (
          <p className="text-xs text-neutral-500 tabular-nums">
            <span className="line-through">de {formatBRLFull(product.originalPrice)}</span>
          </p>
        ) : (
          <p className="text-xs text-neutral-500">
            {product.categoryLabel}
            {product.size ? ` · Tam. ${product.size}` : ''}
          </p>
        )}
      </div>
    </button>
  );
};
