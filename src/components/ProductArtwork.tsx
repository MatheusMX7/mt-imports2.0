import React from 'react';
import { Product } from '../types';

interface ProductArtworkProps {
  product: Product;
  className?: string;
  compact?: boolean;
}

/**
 * Studio flat-lay vector artwork tailored per garment & accessory type.
 * Gives crisp, zero-broken-image boutique presentation matching the store's look.
 */
export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  product,
  className = '',
  compact = false,
}) => {
  const { artwork, primaryColor, secondaryColor = '#FFFFFF', accentLabel = '' } = product;

  const isLightGarment =
    primaryColor.toLowerCase() === '#ffffff' ||
    primaryColor.toLowerCase() === '#fafafa' ||
    primaryColor.toLowerCase() === '#f5f4f0' ||
    primaryColor.toLowerCase() === '#f8fafc' ||
    primaryColor.toLowerCase() === '#f7f7f5' ||
    primaryColor.toLowerCase() === '#f4f4f0' ||
    primaryColor.toLowerCase() === '#f3f4f6' ||
    primaryColor.toLowerCase() === '#e5e7eb' ||
    primaryColor.toLowerCase() === '#d6d3c9' ||
    primaryColor.toLowerCase() === '#d6c7b2' ||
    primaryColor.toLowerCase() === '#d6c3a5' ||
    primaryColor.toLowerCase() === '#d1d5db' ||
    primaryColor.toLowerCase() === '#fbcfe8';

  const strokeColor = isLightGarment ? 'rgba(20,23,21,0.16)' : 'rgba(255,255,255,0.14)';
  const foldShadow = isLightGarment ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0.28)';

  // Hang tag element reused on folded garments
  const renderHangTag = (x: number, y: number, rotate = -14) =>
    compact ? null : (
      <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
        <line x1="8" y1="-6" x2="8" y2="2" stroke="#D1D5DB" strokeWidth="1" />
        <rect x="0" y="0" width="16" height="24" rx="2" fill="#0E4D28" />
        <circle cx="8" cy="4" r="1.4" fill="#FFFFFF" />
        <text
          x="8"
          y="15"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="6.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          m
        </text>
      </g>
    );

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden studio-wood-bg ${className}`}
    >
      {/* Subtle studio wood slat lines like flatlay table */}
      {!compact && (
        <svg
          className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 200 200"
        >
          <line x1="0" y1="40" x2="200" y2="40" stroke="#DDD8CE" strokeWidth="1" />
          <line x1="0" y1="80" x2="200" y2="80" stroke="#DDD8CE" strokeWidth="1" />
          <line x1="0" y1="120" x2="200" y2="120" stroke="#DDD8CE" strokeWidth="1" />
          <line x1="0" y1="160" x2="200" y2="160" stroke="#DDD8CE" strokeWidth="1" />
        </svg>
      )}

      <svg
        viewBox="0 0 200 200"
        className="relative z-10 w-[84%] h-[84%] drop-shadow-[0_10px_14px_rgba(0,0,0,0.10)]"
        role="img"
        aria-label={product.name}
      >
        {artwork === 'hoodie' && (
          <g>
            {/* Sleeves */}
            <path
              d="M52 54 L20 112 L38 122 L58 84 Z"
              fill={primaryColor}
              stroke={strokeColor}
              strokeWidth="1.5"
            />
            <path
              d="M148 54 L180 112 L162 122 L142 84 Z"
              fill={primaryColor}
              stroke={strokeColor}
              strokeWidth="1.5"
            />
            {/* Body */}
            <rect
              x="50"
              y="48"
              width="100"
              height="114"
              rx="10"
              fill={primaryColor}
              stroke={strokeColor}
              strokeWidth="1.5"
            />
            {/* Hood */}
            <path
              d="M66 48 C68 22, 132 22, 134 48 C122 58, 78 58, 66 48 Z"
              fill={primaryColor}
              stroke={strokeColor}
              strokeWidth="1.5"
            />
            <path
              d="M78 46 C86 30, 114 30, 122 46"
              fill="none"
              stroke={foldShadow}
              strokeWidth="3"
            />
            {/* Drawstrings */}
            <line x1="90" y1="54" x2="88" y2="78" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" />
            <line x1="110" y1="54" x2="112" y2="78" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" />
            {/* Kangaroo pocket */}
            <path
              d="M68 122 L132 122 L140 150 L60 150 Z"
              fill={foldShadow}
              stroke={strokeColor}
              strokeWidth="1"
            />
            {/* Embroidery */}
            <text
              x="100"
              y="96"
              textAnchor="middle"
              fill={secondaryColor}
              fontSize="9"
              fontWeight="700"
              letterSpacing="1.2"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {accentLabel}
            </text>
            <rect x="88" y="102" width="24" height="3.5" fill="#B91C1C" rx="1" />
            {renderHangTag(122, 52, 12)}
          </g>
        )}

        {(artwork === 'tshirt' || artwork === 'oversized') && (
          <g>
            {/* Folded boutique presentation */}
            <path
              d="M42 44 L72 34 C82 42, 118 42, 128 34 L158 44 L176 76 L152 88 L144 72 L144 166 L56 166 L56 72 L48 88 L24 76 Z"
              fill={primaryColor}
              stroke={strokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Collar */}
            <path
              d="M74 35 C84 52, 116 52, 126 35"
              fill="none"
              stroke={strokeColor}
              strokeWidth="3"
            />
            <path
              d="M78 35 C86 46, 114 46, 122 35"
              fill={foldShadow}
            />
            {/* Graphic print */}
            {artwork === 'oversized' ? (
              <g opacity="0.9">
                <path
                  d="M76 80 C66 92, 74 114, 92 122 M124 80 C134 92, 126 114, 108 122"
                  fill="none"
                  stroke={secondaryColor}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <text
                  x="100"
                  y="102"
                  textAnchor="middle"
                  fill={secondaryColor}
                  fontSize="10"
                  fontWeight="800"
                  letterSpacing="1.5"
                >
                  {accentLabel}
                </text>
              </g>
            ) : (
              <g>
                <rect
                  x="76"
                  y="78"
                  width="48"
                  height="18"
                  rx="2"
                  fill="none"
                  stroke={secondaryColor}
                  strokeWidth="1.2"
                  opacity="0.7"
                />
                <text
                  x="100"
                  y="90"
                  textAnchor="middle"
                  fill={secondaryColor}
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                >
                  {accentLabel}
                </text>
              </g>
            )}
            {renderHangTag(130, 48, 16)}
          </g>
        )}

        {artwork === 'polo' && (
          <g>
            <path
              d="M44 46 L74 36 L126 36 L156 46 L174 78 L150 90 L142 74 L142 166 L58 166 L58 74 L50 90 L26 78 Z"
              fill={primaryColor}
              stroke={strokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Polo collar & placket */}
            <path
              d="M74 36 L94 56 L100 46 L106 56 L126 36 Z"
              fill={primaryColor}
              stroke={strokeColor}
              strokeWidth="1.5"
            />
            <rect
              x="96"
              y="48"
              width="8"
              height="26"
              rx="1.5"
              fill={foldShadow}
              stroke={strokeColor}
              strokeWidth="1"
            />
            <circle cx="100" cy="56" r="1.6" fill={secondaryColor} />
            <circle cx="100" cy="66" r="1.6" fill={secondaryColor} />
            {/* Chest emblem */}
            <rect x="116" y="74" width="12" height="7" rx="1" fill={secondaryColor} />
            {renderHangTag(64, 52, -14)}
          </g>
        )}

        {(artwork === 'short-tactel' ||
          artwork === 'short-sarja' ||
          artwork === 'short-linho' ||
          artwork === 'short-beach') && (
          <g>
            {/* Waistband */}
            <path
              d="M48 44 L152 44 L164 148 L108 152 L100 110 L92 152 L36 148 Z"
              fill={primaryColor}
              stroke={strokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Waistband ribbing */}
            <rect
              x="48"
              y="44"
              width="104"
              height="16"
              rx="3"
              fill={foldShadow}
              stroke={strokeColor}
              strokeWidth="1"
            />
            {/* Drawstrings */}
            <path
              d="M95 52 C92 70, 86 78, 84 88 M105 52 C108 70, 114 78, 116 88"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Pocket stitching */}
            <path d="M52 70 C54 88, 48 102, 42 108" fill="none" stroke={strokeColor} strokeWidth="1.2" />
            <path d="M148 70 C146 88, 152 102, 158 108" fill="none" stroke={strokeColor} strokeWidth="1.2" />
            {/* Beach stripe accent */}
            {artwork === 'short-beach' && (
              <path d="M132 60 L152 60 L161 136 L142 136 Z" fill={secondaryColor} opacity="0.85" />
            )}
            {renderHangTag(132, 48, 14)}
          </g>
        )}

        {(artwork === 'pants-tailored' || artwork === 'pants-jeans' || artwork === 'pants-jogger') && (
          <g>
            {/* Folded boutique trousers */}
            <path
              d="M60 28 L140 28 L148 172 L104 172 L100 94 L96 172 L52 172 Z"
              fill={primaryColor}
              stroke={strokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Waistband & belt loops */}
            <rect x="60" y="28" width="80" height="14" fill={foldShadow} stroke={strokeColor} strokeWidth="1" />
            <circle cx="100" cy="35" r="2.2" fill="#D4AF37" />
            <line x1="74" y1="28" x2="74" y2="42" stroke={strokeColor} strokeWidth="2.5" />
            <line x1="126" y1="28" x2="126" y2="42" stroke={strokeColor} strokeWidth="2.5" />
            {/* Center fly */}
            <path d="M100 42 L100 72 C100 78, 94 82, 92 84" fill="none" stroke={strokeColor} strokeWidth="1.4" />
            {/* Jogger cuffs */}
            {artwork === 'pants-jogger' && (
              <g>
                <rect x="52" y="162" width="44" height="10" rx="2" fill={foldShadow} />
                <rect x="104" y="162" width="44" height="10" rx="2" fill={foldShadow} />
              </g>
            )}
            {renderHangTag(122, 34, 10)}
          </g>
        )}

        {(artwork === 'watch-hublot' || artwork === 'watch-invicta' || artwork === 'watch-diesel') && (
          <g>
            {/* Top & bottom strap */}
            <rect x="78" y="18" width="44" height="44" rx="4" fill={primaryColor} stroke="#374151" strokeWidth="1.5" />
            <rect x="78" y="138" width="44" height="44" rx="4" fill={primaryColor} stroke="#374151" strokeWidth="1.5" />
            {/* Strap ridges */}
            <line x1="84" y1="30" x2="116" y2="30" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
            <line x1="84" y1="170" x2="116" y2="170" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
            {/* Crown */}
            <rect x="148" y="92" width="8" height="16" rx="2" fill={secondaryColor} />
            {/* Case */}
            <circle cx="100" cy="100" r="48" fill={primaryColor} stroke={secondaryColor} strokeWidth="5" />
            {/* Dial */}
            <circle cx="100" cy="100" r="39" fill="#0B0F17" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            {/* Bezel screws for Hublot */}
            {artwork === 'watch-hublot' &&
              [0, 60, 120, 180, 240, 300].map((deg) => (
                <circle
                  key={deg}
                  cx={100 + 43.5 * Math.cos((deg * Math.PI) / 180)}
                  cy={100 + 43.5 * Math.sin((deg * Math.PI) / 180)}
                  r="1.8"
                  fill="#E5E7EB"
                />
              ))}
            {/* Subdials */}
            <circle cx="85" cy="102" r="9" fill="none" stroke={secondaryColor} strokeWidth="1.2" opacity="0.8" />
            <circle cx="115" cy="102" r="9" fill="none" stroke={secondaryColor} strokeWidth="1.2" opacity="0.8" />
            <circle cx="100" cy="116" r="8" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            {/* Hands */}
            <line x1="100" y1="100" x2="100" y2="70" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="100" y1="100" x2="122" y2="92" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" />
            <circle cx="100" cy="100" r="3.2" fill={secondaryColor} />
          </g>
        )}

        {artwork === 'bracelet-leather' && (
          <g>
            {/* Braided leather stacked band */}
            <ellipse cx="100" cy="100" rx="58" ry="44" fill="none" stroke="#18181B" strokeWidth="16" />
            <ellipse cx="100" cy="100" rx="58" ry="44" fill="none" stroke="#3F3F46" strokeWidth="3" strokeDasharray="6 6" />
            <rect x="86" y="136" width="28" height="16" rx="3" fill="#9CA3AF" stroke="#52525B" strokeWidth="1.5" />
          </g>
        )}

        {artwork === 'bracelet-beads' && (
          <g>
            {Array.from({ length: 16 }).map((_, i) => {
              const angle = (i * 2 * Math.PI) / 16;
              const cx = 100 + 48 * Math.cos(angle);
              const cy = 100 + 48 * Math.sin(angle);
              const isAccent = i === 0 || i === 8;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={isAccent ? 10 : 8.5}
                  fill={isAccent ? '#D4D4D8' : '#27272A'}
                  stroke="#09090B"
                  strokeWidth="1.2"
                />
              );
            })}
          </g>
        )}

        {artwork === 'belt' && (
          <g>
            {/* Coiled leather belt */}
            <circle cx="100" cy="102" r="54" fill="none" stroke={primaryColor} strokeWidth="16" />
            <circle cx="100" cy="102" r="40" fill="none" stroke={primaryColor} strokeWidth="12" opacity="0.85" />
            {/* Metallic buckle */}
            <rect
              x="76"
              y="34"
              width="48"
              height="32"
              rx="4"
              fill="none"
              stroke={secondaryColor}
              strokeWidth="6"
            />
            <rect x="86" y="38" width="26" height="24" rx="2" fill="#0F172A" opacity="0.2" />
            <text
              x="100"
              y="54"
              textAnchor="middle"
              fill={secondaryColor}
              fontSize="9"
              fontWeight="700"
            >
              {accentLabel}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
