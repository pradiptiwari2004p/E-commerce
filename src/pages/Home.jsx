import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  TrendingUp,
  ShieldCheck,
  Truck,
  RotateCcw,
  Zap,
  Star,
  Tag
} from 'lucide-react';
import { getProducts } from '../services/productService';
import { CATEGORIES_DATA } from '../utils/mockData';
import CategoryCard from '../components/product/CategoryCard';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/common/Button';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFeatured = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProducts();
      // Pick top 8 trending/highest rated products
      setFeaturedProducts(data.slice(0, 8));
    } catch (err) {
      setError('Unable to load trending products right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeatured();
  }, []);

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-white to-slate-50 pt-8 sm:pt-14 pb-16 sm:pb-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100/80 border border-indigo-200 text-indigo-800 text-xs font-bold tracking-tight shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>Spring 2026 Collection Live</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                Discover Products <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                  You'll Love
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Shop quality products, discover new favorites, and enjoy a seamless shopping experience with lightning-fast delivery and verified customer reviews.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link to="/shop" className="w-full sm:w-auto">
                  <Button size="lg" variant="primary" fullWidth icon={ArrowRight}>
                    Shop Now
                  </Button>
                </Link>
                <a href="#categories" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" fullWidth>
                    Explore Categories
                  </Button>
                </a>
              </div>

              {/* Social Proof Trust Points */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                    ))}
                  </div>
                  <span className="font-semibold text-slate-800">4.9 / 5 Rating</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-indigo-600" />
                  <span>Free Shipping Over $100</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Verified Quality</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Graphic */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative glow backdrop */}
                <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-3xl blur-xl opacity-20 animate-pulse" />

                {/* Hero Showcase Card */}
                <div className="relative rounded-3xl bg-white border border-slate-200/90 shadow-2xl p-6 overflow-hidden">
                  <div className="relative aspect-4/3 rounded-2xl bg-gradient-to-tr from-slate-100 to-indigo-50/50 p-6 flex items-center justify-center overflow-hidden">
                    <img
                      src="https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png"
                      alt="Featured Monitor"
                      className="max-h-56 object-contain mix-blend-multiply transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900 text-white text-[11px] font-bold tracking-tight">
                      Editor's Pick
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Acer 21.5" IPS Ultra-Thin</h4>
                      <p className="text-xs text-slate-600">Electronics • 4.8 ★ (250 reviews)</p>
                    </div>
                    <div className="text-right">
                      <span className="text-base font-extrabold text-indigo-600 font-display">$599.00</span>
                      <span className="block text-[10px] text-emerald-600 font-bold">25% OFF</span>
                    </div>
                  </div>

                  {/* Floating Pill Badges */}
                  <div className="absolute -bottom-2 -left-2 sm:-left-4 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-3 shadow-xl flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">Fast Delivery</span>
                      <span className="text-[10px] text-slate-600">Dispatched in 24h</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Categories Section */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Browse Categories
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Shop by Department
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            <span>View All Departments</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES_DATA.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* 3. Promotional Flash Sale Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-12 overflow-hidden shadow-2xl border border-indigo-900/50">
          <div className="absolute right-0 top-0 -bottom-10 w-1/2 bg-gradient-to-l from-indigo-500/20 to-transparent pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/30 text-indigo-200 text-xs font-bold">
                <Tag className="w-3.5 h-3.5" />
                <span>Special Promotion</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-white">
                Get <span className="text-indigo-400">10% Extra Discount</span> on your entire cart
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Use promo code <strong className="text-white bg-slate-800 px-2 py-0.5 rounded-md font-mono border border-slate-700">SAVE10</strong> during checkout to claim your savings. Limited time offer!
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link to="/shop">
                <Button size="lg" variant="primary">
                  Claim Offer & Shop
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Trending Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
              <TrendingUp className="w-4 h-4" />
              <span>Trending Now</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Top Rated Products
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            <span>Explore Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <ProductGrid
          products={featuredProducts}
          loading={loading}
          error={error}
          onRetry={fetchFeatured}
          skeletonCount={8}
        />
      </section>
    </div>
  );
};

export default Home;
