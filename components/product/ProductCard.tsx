"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, MessageCircle, Percent } from 'lucide-react';
import { useState } from 'react';
import { Product, ProductImage, Offer } from '@/types/database';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product & {
    images: ProductImage[];
    offers?: Offer[];
  };
  language?: 'en' | 'ta';
  onWishlistToggle?: (productId: string) => void;
  isWishlisted?: boolean;
}

export function ProductCard({ product, language = 'en', onWishlistToggle, isWishlisted = false }: ProductCardProps) {
  const primaryImage = product.images?.find(img => img.is_primary) || product.images?.[0];
  const [imageLoaded, setImageLoaded] = useState(false);

  const discountPercentage = product.compare_at_price
    ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
    : 0;

  const hasOffer = product.offers && product.offers.length > 0;
  const effectiveDiscount = hasOffer
    ? product.offers!.reduce((max, offer) => {
        if (offer.discount_type === 'percentage') {
          return Math.max(max, offer.discount_value);
        }
        return max;
      }, discountPercentage)
    : discountPercentage;

  const productName = language === 'ta' && product.name_ta ? product.name_ta : product.name;
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';
  const whatsappMessage = encodeURIComponent(
    `Hi Dharvi Closets, I want to order:\nProduct: ${productName}\nSKU: ${product.sku}\nSize: (please specify)\nColor: (please specify)\nPrice: ₹${product.price}`
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <button
        onClick={(e) => {
          e.preventDefault();
          onWishlistToggle?.(product.id);
        }}
        className={cn(
          "absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-300",
          isWishlisted
            ? "bg-rose-50 text-rose-500"
            : "bg-white/90 text-gray-600 hover:bg-rose-50 hover:text-rose-500"
        )}
      >
        <Heart className={cn("w-5 h-5", isWishlisted && "fill-current")} />
      </button>

      {effectiveDiscount > 0 && (
        <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-amber-400 to-gold-500 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1 shadow-md">
          <Percent className="w-3 h-3" />
          {effectiveDiscount}% OFF
        </div>
      )}

      {product.is_new_arrival && (
        <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-blush-400 to-blush-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
          NEW
        </div>
      )}

      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-blush-50 to-cream-100 animate-pulse" />
          )}
          {primaryImage && (
            <Image
              src={primaryImage.image_url}
              alt={primaryImage.alt_text || productName}
              fill
              className={cn(
                "object-cover transition-all duration-500 group-hover:scale-105",
                imageLoaded ? "opacity-100" : "opacity-0"
              )}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              onLoad={() => setImageLoaded(true)}
            />
          )}

          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Order
              </a>
            </div>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-serif text-base font-medium text-gray-800 hover:text-blush-600 transition-colors line-clamp-2 mb-1">
            {productName}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-lg font-bold text-gray-900">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {product.compare_at_price && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.compare_at_price.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {!product.is_in_stock && (
          <p className="text-xs text-rose-500 mt-1">Out of Stock</p>
        )}
        {product.stock_quantity <= product.low_stock_threshold && product.is_in_stock && (
          <p className="text-xs text-amber-600 mt-1">Limited Stock</p>
        )}

        <div className="flex items-center gap-1 mt-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className="w-3.5 h-3.5 text-amber-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-xs text-gray-500 ml-1">(0)</span>
        </div>
      </div>
    </motion.div>
  );
}
