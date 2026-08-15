import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  Check,
  Star,
  Share2,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { getProductById, getRelatedProducts } from '../services/productService';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency, calculateDiscount } from '../utils/helpers';
import RatingStars from '../components/common/RatingStars';
import QuantitySelector from '../components/common/QuantitySelector';
import Badge from '../components/common/Badge';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import ProductCard from '../components/product/ProductCard';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addedAnim, setAddedAnim] = useState(false);

  const fetchDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProductById(id);
      setProduct(data);
      setQuantity(1);

      if (data && data.category) {
        const related = await getRelatedProducts(data.category, id);
        setRelatedProducts(related);
      }
    } catch (err) {
      setError(err.message || 'Product not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="h-6 w-64 rounded-md skeleton-shimmer mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-square rounded-3xl skeleton-shimmer" />
          <div className="space-y-6">
            <div className="h-8 w-3/4 rounded-lg skeleton-shimmer" />
            <div className="h-6 w-32 rounded-md skeleton-shimmer" />
            <div className="h-24 w-full rounded-xl skeleton-shimmer" />
            <div className="h-12 w-48 rounded-xl skeleton-shimmer" />
            <div className="h-14 w-full rounded-2xl skeleton-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Product Not Found</h2>
        <p className="text-slate-600 text-sm mb-6">
          The item you are looking for might have been removed or is temporarily unavailable.
        </p>
        <Link to="/shop">
          <Button size="lg" variant="primary">
            Return to Shop
          </Button>
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const discountInfo = calculateDiscount(product.price, product.discountPercentage || 15);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1200);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!', 'info');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { label: 'Shop', path: '/shop' },
          { label: product.category, path: `/shop?category=${encodeURIComponent(product.category)}` },
          { label: product.title },
        ]}
        className="mb-8"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-16">
        <div className="lg:col-span-6">
          <div className="sticky top-24 bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 flex items-center justify-center aspect-square shadow-sm overflow-hidden relative group">
            {product.discountPercentage > 0 && (
              <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-xl bg-rose-500 text-white text-xs font-bold shadow-md shadow-rose-500/20">
                SAVE {product.discountPercentage}%
              </span>
            )}

            <button
              type="button"
              onClick={handleShare}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
              aria-label="Share product"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <img
              src={product.image}
              alt={product.title}
              className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col space-y-6">
          <div className="flex items-center gap-2.5">
            <Badge variant="indigo" size="md">
              {product.category}
            </Badge>
            <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              In Stock • Ready to Ship
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
            {product.title}
          </h1>

          <div className="flex items-center gap-4 py-1">
            <RatingStars
              rating={product.rating?.rate || 4.5}
              reviewCount={product.rating?.count || 120}
              size="md"
            />
            <span className="text-slate-300">•</span>
            <span className="text-xs font-semibold text-indigo-600">
              Verified Purchase Reviews
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-baseline gap-3">
            <span className="text-3xl font-black text-slate-900 font-display">
              {formatCurrency(product.price)}
            </span>
            {product.discountPercentage > 0 && (
              <>
                <span className="text-base text-slate-600 line-through">
                  {formatCurrency(discountInfo.originalPrice)}
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                  You Save {formatCurrency(discountInfo.savings)} ({product.discountPercentage}%)
                </span>
              </>
            )}
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-4 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Quantity:
              </span>
              <QuantitySelector
                quantity={quantity}
                onQuantityChange={setQuantity}
                size="md"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <Button
                type="button"
                size="lg"
                variant="primary"
                onClick={handleAddToCart}
                disabled={addedAnim}
                className="w-full sm:flex-1"
                icon={addedAnim ? Check : ShoppingBag}
              >
                {addedAnim ? 'Added to Cart!' : 'Add to Cart'}
              </Button>

              <Button
                type="button"
                size="lg"
                variant="secondary"
                onClick={handleBuyNow}
                className="w-full sm:flex-1"
                icon={Zap}
              >
                Buy Now
              </Button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={inWishlist ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  inWishlist
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-rose-600'
                }`}
              >
                <Heart
                  className={`w-5 h-5 ${
                    inWishlist ? 'fill-rose-600 stroke-rose-600' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
            <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-slate-50">
              <Truck className="w-4 h-4 text-indigo-600" />
              <span className="font-semibold text-slate-800">Free Express</span>
              <span className="text-[10px] text-slate-600">Orders over $100</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-slate-50">
              <RotateCcw className="w-4 h-4 text-amber-600" />
              <span className="font-semibold text-slate-800">30-Day Return</span>
              <span className="text-[10px] text-slate-600">Money back guarantee</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-slate-50">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="font-semibold text-slate-800">2-Year Warranty</span>
              <span className="text-[10px] text-slate-600">100% Genuine</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-10 mb-16">
        <div className="flex items-center gap-8 border-b border-slate-200 pb-px mb-6 overflow-x-auto">
          {['description', 'specifications', 'reviews'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-bold capitalize transition-colors border-b-2 cursor-pointer whitespace-nowrap ${
                activeTab === tab
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab === 'reviews'
                ? `Customer Reviews (${product.rating?.count || 120})`
                : tab}
            </button>
          ))}
        </div>

        <div className="text-sm text-slate-700 leading-relaxed max-w-3xl">
          {activeTab === 'description' && (
            <div className="space-y-4">
              <p>{product.description}</p>
              <p>
                Engineered with high quality materials for long-lasting durability and superior everyday performance. All components are thoroughly tested before packaging.
              </p>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
              <div className="grid grid-cols-3 p-3 text-xs">
                <span className="font-semibold text-slate-600">Category</span>
                <span className="col-span-2 font-medium text-slate-900 capitalize">{product.category}</span>
              </div>
              <div className="grid grid-cols-3 p-3 text-xs bg-slate-50/50">
                <span className="font-semibold text-slate-600">Model SKU</span>
                <span className="col-span-2 font-medium text-slate-900 font-mono">SPH-{product.id}-2026</span>
              </div>
              <div className="grid grid-cols-3 p-3 text-xs">
                <span className="font-semibold text-slate-600">Warranty</span>
                <span className="col-span-2 font-medium text-slate-900">2-Year International Manufacturer Warranty</span>
              </div>
              <div className="grid grid-cols-3 p-3 text-xs bg-slate-50/50">
                <span className="font-semibold text-slate-600">Availability</span>
                <span className="col-span-2 font-medium text-emerald-700 font-bold">In Stock (Dispatched from local hub)</span>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-3xl font-black text-slate-900 font-display">
                  {product.rating?.rate}
                </div>
                <div>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-slate-600">
                    Based on {product.rating?.count || 120} verified customer reviews
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-100 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900 text-xs">Sarah Jenkins</span>
                  <span className="text-[11px] text-slate-600">Verified Buyer • 2 days ago</span>
                </div>
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 stroke-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-600">
                  "Exceeded all my expectations. High quality build, fast delivery, and very responsive customer support."
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="border-t border-slate-200 pt-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Recommendations
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                You May Also Like
              </h2>
            </div>
            <Link
              to={`/shop?category=${encodeURIComponent(product.category)}`}
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              <span>More in {product.category}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relProduct) => (
              <ProductCard key={relProduct.id} product={relProduct} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
