"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Banner } from '@/types/database';
import { cn } from '@/lib/utils';

interface HeroCarouselProps {
  banners: Banner[];
  language?: 'en' | 'ta';
  autoPlayInterval?: number;
}

export function HeroCarousel({ banners, language = 'en', autoPlayInterval = 5000 }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const activeBanners = banners.filter(b => b.is_active);
  const totalBanners = activeBanners.length;

  useEffect(() => {
    if (isHovered || totalBanners <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalBanners);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [isHovered, totalBanners, autoPlayInterval]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalBanners);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + totalBanners) % totalBanners);
  };

  const currentBanner = activeBanners[currentIndex];

  if (!currentBanner) {
    return (
      <div className="relative h-[60vh] md:h-[80vh] bg-gradient-to-br from-blush-100 via-cream-50 to-amber-50 flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-800 mb-4">
            Dharvi Closets
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Elegant Fashion for Every Occasion
          </p>
        </div>
      </div>
    );
  }

  const title = language === 'ta' && currentBanner.title_ta ? currentBanner.title_ta : currentBanner.title;
  const subtitle = language === 'ta' && currentBanner.subtitle_ta ? currentBanner.subtitle_ta : currentBanner.subtitle;
  const linkText = language === 'ta' && currentBanner.link_text_ta ? currentBanner.link_text_ta : currentBanner.link_text;

  return (
    <div
      className="relative h-[60vh] md:h-[85vh] overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0">
            <Image
              src={currentBanner.image_url}
              alt={title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div
              className="absolute inset-0"
              style={{
                background: currentBanner.overlay_color
                  ? `linear-gradient(to right, ${currentBanner.overlay_color}, transparent)`
                  : 'linear-gradient(to right, rgba(0,0,0,0.4), transparent)',
              }}
            />
          </div>

          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4 md:px-6">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="max-w-2xl"
              >
                <h2
                  className={cn(
                    "text-3xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 md:mb-6",
                    currentBanner.text_color === '#FFFFFF' ? 'text-white' : 'text-gray-800'
                  )}
                >
                  {title}
                </h2>
                {subtitle && (
                  <p
                    className={cn(
                      "text-lg md:text-xl lg:text-2xl mb-6 md:mb-8",
                      currentBanner.text_color === '#FFFFFF' ? 'text-white/90' : 'text-gray-700'
                    )}
                  >
                    {subtitle}
                  </p>
                )}
                {currentBanner.link_url && (
                  <Link
                    href={currentBanner.link_url}
                    className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-full font-medium hover:bg-blush-50 hover:text-blush-700 transition-all shadow-lg hover:shadow-xl"
                  >
                    {linkText || 'Shop Now'}
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {totalBanners > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white transition-all group"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800 group-hover:text-blush-600" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white transition-all group"
          >
            <ChevronRight className="w-6 h-6 text-gray-800 group-hover:text-blush-600" />
          </button>
        </>
      )}

      {totalBanners > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {activeBanners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                index === currentIndex
                  ? "w-8 bg-white"
                  : "bg-white/50 hover:bg-white/75"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
