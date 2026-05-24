"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Heart,
  Star,
  MessageCircle,
  Instagram,
  Sparkles,
  Calendar,
  Percent,
  ThumbsUp,
} from 'lucide-react';
import { HeroCarousel } from '@/components/layout/HeroCarousel';
import { ProductCard } from '@/components/product/ProductCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/lib/supabase';
import { Product, Category, Banner, FestivalCampaign, InstagramPost, ProductImage, Offer } from '@/types/database';

export default function HomePage() {
  const { language } = useLanguage();
  const [banners, setBanners] = useState<Banner[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<(Product & { images: ProductImage[], offers: Offer[] })[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<(Product & { images: ProductImage[], offers: Offer[] })[]>([]);
  const [newArrivals, setNewArrivals] = useState<(Product & { images: ProductImage[], offers: Offer[] })[]>([]);
  const [activeCampaign, setActiveCampaign] = useState<FestivalCampaign | null>(null);
  const [instagramPosts, setInstagramPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomepageData();
  }, []);

  const fetchHomepageData = async () => {
    try {
      setLoading(true);

      // Fetch banners
      const { data: bannersData } = await supabase
        .from('banners')
        .select('*')
        .eq('is_active', true)
        .eq('position', 'hero')
        .order('display_order', { ascending: true });

      // Fetch categories
      const { data: categoriesData } = await supabase
        .from('categories')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      // Fetch featured products
      const { data: featuredData } = await supabase
        .from('products')
        .select(`
          *,
          images:product_images(*),
          offers:product_offers(
            offer:offers(*)
          )
        `)
        .eq('is_active', true)
        .eq('is_featured', true)
        .order('created_at', { ascending: false })
        .limit(4);

      // Fetch trending products
      const { data: trendingData } = await supabase
        .from('products')
        .select(`
          *,
          images:product_images(*),
          offers:product_offers(
            offer:offers(*)
          )
        `)
        .eq('is_active', true)
        .eq('is_trending', true)
        .order('view_count', { ascending: false })
        .limit(8);

      // Fetch new arrivals
      const { data: newArrivalsData } = await supabase
        .from('products')
        .select(`
          *,
          images:product_images(*),
          offers:product_offers(
            offer:offers(*)
          )
        `)
        .eq('is_active', true)
        .eq('is_new_arrival', true)
        .order('created_at', { ascending: false })
        .limit(8);

      // Fetch active festival campaign
      const { data: campaignsData } = await supabase
        .from('festival_campaigns')
        .select('*')
        .eq('is_active', true)
        .lte('starts_at', new Date().toISOString())
        .gte('ends_at', new Date().toISOString())
        .limit(1);

      // Fetch Instagram posts
      const { data: instagramData } = await supabase
        .from('instagram_posts')
        .select('*')
        .eq('is_visible', true)
        .order('instagram_timestamp', { ascending: false })
        .limit(6);

      // Set state with fetched data
      if (bannersData) {
        setBanners(bannersData);
      }

      if (categoriesData) {
        setCategories(categoriesData);
      }

      if (featuredData) {
        const processed = featuredData.map(p => ({
          ...p,
          offers: p.offers?.map((po: any) => po.offer).filter(Boolean) || []
        }));
        setFeaturedProducts(processed);
      }

      if (trendingData) {
        const processed = trendingData.map(p => ({
          ...p,
          offers: p.offers?.map((po: any) => po.offer).filter(Boolean) || []
        }));
        setTrendingProducts(processed);
      }

      if (newArrivalsData) {
        const processed = newArrivalsData.map(p => ({
          ...p,
          offers: p.offers?.map((po: any) => po.offer).filter(Boolean) || []
        }));
        setNewArrivals(processed);
      }

      if (campaignsData && campaignsData.length > 0) {
        setActiveCampaign(campaignsData[0]);
      }

      if (instagramData) {
        setInstagramPosts(instagramData);
      }

    } catch (error) {
      console.error('Error fetching homepage data:', error);
    } finally {
      setLoading(false);
    }
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+919876543210';
  const whatsappMessage = language === 'ta'
    ? 'வணக்கம்! எனக்கு உங்கள் தயாரிப்புகளைப் பற்றி அறிய விரும்புகிறேன்.'
    : 'Hi! I would like to know more about your products.';

  return (
    <div className="min-h-screen">
      {/* Hero Carousel */}
      <HeroCarousel banners={banners} language={language} />

      {/* Festival Campaign Banner */}
      {activeCampaign && (
        <div
          className="relative py-4 md:py-6 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${activeCampaign.primary_color}20, ${activeCampaign.secondary_color}40)`,
          }}
        >
          <div className="container mx-auto px-4 flex items-center justify-center gap-3">
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-gold-600 animate-pulse" />
            <h2 className="text-lg md:text-2xl font-serif font-bold text-gray-800">
              {language === 'ta' && activeCampaign.name_ta
                ? activeCampaign.name_ta
                : activeCampaign.name}
            </h2>
            {activeCampaign.special_discount_percent && (
              <span className="text-base md:text-xl font-bold text-rose-600">
                {activeCampaign.special_discount_percent}% OFF
              </span>
            )}
            <Link
              href={`/collection/${activeCampaign.slug}`}
              className="flex items-center gap-1 text-gold-700 hover:text-gold-800 font-medium"
            >
              Shop Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Categories Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8 md:mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-2">
              {language === 'ta' ? 'வகைகள்' : 'Shop by Category'}
            </h2>
            <p className="text-gray-600">
              {language === 'ta'
                ? 'உங்களுக்கு பிடித்தமான வகையைத் தேர்வு செய்யுங்கள்'
                : 'Find your perfect style from our curated collections'}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {categories.map((category, index) => {
              const categoryName = language === 'ta' && category.name_ta
                ? category.name_ta
                : category.name;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <Link
                    href={`/category/${category.slug}`}
                    className="group block relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-blush-50 to-cream-100 shadow-sm hover:shadow-xl transition-all duration-300"
                  >
                    {category.image_url && (
                      <div className="absolute inset-0">
                        <Image
                          src={category.image_url}
                          alt={categoryName}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-end p-3 md:p-4">
                      <h3 className="text-base md:text-lg font-serif font-semibold text-white">
                        {categoryName}
                      </h3>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-cream-50 to-blush-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800">
                {language === 'ta' ? 'சிறப்புத் தொகுப்புகள்' : 'Featured Collection'}
              </h2>
              <p className="text-gray-600">
                {language === 'ta'
                  ? 'எங்கள் சிறந்த தயாரிப்புகள்'
                  : 'Handpicked styles just for you'}
              </p>
            </div>
            <Link
              href="/collection/featured"
              className="flex items-center gap-2 text-blush-700 hover:text-blush-800 font-medium group"
            >
              {language === 'ta' ? 'அனைத்தையும் காண' : 'View All'}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} language={language} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-gold-100 text-gold-600">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800">
                  {language === 'ta' ? 'பிரபலமானவை' : 'Trending Now'}
                </h2>
                <p className="text-gray-600">
                  {language === 'ta'
                    ? 'அனைவரும் விரும்புவது'
                    : 'What everyone is loving'}
                </p>
              </div>
            </div>
            <Link
              href="/collection/trending"
              className="flex items-center gap-2 text-blush-700 hover:text-blush-800 font-medium group"
            >
              {language === 'ta' ? 'அனைத்தையும் காண' : 'View All'}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} language={language} />
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA Banner */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-green-50 to-blush-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-green-500 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-blush-500 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500 text-white text-sm font-medium mb-6">
              <MessageCircle className="w-4 h-4" />
              Easy Ordering
            </div>

            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800 mb-4">
              {language === 'ta'
                ? 'வாட்ஸ்அப்பில் எளிதாக ஆர்டர் செய்யுங்கள்'
                : 'Order Easily on WhatsApp'}
            </h2>

            <p className="text-lg text-gray-600 mb-8">
              {language === 'ta'
                ? 'உங்களுக்கு பிடித்தமான தயாரிப்பைத் தேர்வு செய்து, வாட்ஸ்அப்பில் எங்களுக்கு செய்தி அனுப்புங்கள். எங்கள் குழு உங்களைத் தொடர்பு கொண்டு ஆர்டரை முடிக்க உதவும்.'
                : 'Browse products, click WhatsApp Order, and we\'ll help you complete your purchase. No payment gateway needed!'}
            </p>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <MessageCircle className="w-6 h-6" />
              {language === 'ta' ? 'இப்போது வாட்ஸ்அப் செய்ய' : 'Chat on WhatsApp'}
            </a>
          </motion.div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blush-100 text-blush-600">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800">
                  {language === 'ta' ? 'புதிய வரவுகள்' : 'New Arrivals'}
                </h2>
                <p className="text-gray-600">
                  {language === 'ta'
                    ? 'புதிதாக வந்தவை'
                    : 'Fresh styles just added'}
                </p>
              </div>
            </div>
            <Link
              href="/collection/new-arrivals"
              className="flex items-center gap-2 text-blush-700 hover:text-blush-800 font-medium group"
            >
              {language === 'ta' ? 'அனைத்தையும் காண' : 'View All'}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} language={language} />
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8 md:mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-2">
              {language === 'ta' ? 'வாடிக்கையாளர் கருத்துகள்' : 'Customer Love'}
            </h2>
            <p className="text-gray-600">
              {language === 'ta'
                ? 'எங்கள் வாடிக்கையாளர்கள் என்ன சொல்கிறார்கள்'
                : 'See what our customers are saying'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Priya Sharma',
                location: 'Chennai',
                rating: 5,
                review: 'Beautiful collection! The saree quality is amazing.',
                review_ta: 'அருமையான தொகுப்பு! புடவை தரம் மிகவும் நன்று.',
              },
              {
                name: 'Anitha Rajesh',
                location: 'Bangalore',
                rating: 5,
                review: 'Excellent customer service through WhatsApp!',
                review_ta: 'வாட்ஸ்அப் மூலம் சிறந்த வாடிக்கையாளர் சேவை!',
              },
              {
                name: 'Lakshmi Devi',
                location: 'Coimbatore',
                rating: 5,
                review: 'The lehenga was absolutely stunning!',
                review_ta: 'லெஹெங்கா மிகவும் அழகாக இருந்தது!',
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="bg-gradient-to-br from-blush-50 to-cream-50 rounded-2xl p-6 shadow-sm"
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-amber-400 fill-current"
                      />
                    ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{language === 'ta' ? testimonial.review_ta : testimonial.review}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blush-300 to-blush-500 flex items-center justify-center text-white font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-blush-100 via-gold-50 to-lavender-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto text-center"
          >
            <Sparkles className="w-12 h-12 text-gold-500 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-3">
              {language === 'ta' ? 'செய்திமடலில் சேருங்கள்' : 'Join Our Newsletter'}
            </h2>
            <p className="text-gray-600 mb-6">
              {language === 'ta'
                ? 'புதிய வரவுகள், சலுகைகளைப் பெறுங்கள்'
                : 'Get updates on new arrivals and special offers'}
            </p>
            <form className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="email"
                placeholder={language === 'ta' ? 'உங்கள் மின்னஞ்சல்' : 'Enter your email'}
                className="flex-1 max-w-md px-5 py-3 rounded-full bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blush-300"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-full font-medium transition-colors"
              >
                {language === 'ta' ? 'சேருங்கள்' : 'Subscribe'}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 md:w-16 md:h-16 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-white" />
      </a>
    </div>
  );
}
