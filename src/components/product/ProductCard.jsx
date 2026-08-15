import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatCurrency, calculateDiscount } from '../../utils/helpers';
import RatingStars from '../common/RatingStars';
import Badge from '../common/Badge';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [addedAnim, setAddedAnim] = useState(false);

  if (!product) return null;

  const inWishlist = isInWishlist(product.id);
  const discountInfo = calculateDiscount(product.price, product.discountPercentage || 15);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1200);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200/80 hover:border-slate-300/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 flex flex-col h-full overflow-hidden">
      {/* Product Image Container */}
      <div className="relative w-full aspect-square bg-slate-50 p-6 flex items-center justify-center overflow-hidden">
        {product.discountPercentage > 0 && (
          <span className="absolute top-3 left-3 z-10 px-2 py-1 rounded-lg bg-rose-500 text-white text-[11px] font-bold tracking-tight shadow-sm shadow-rose-500/20">
            -{product.discountPercentage}% OFF
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlistToggle}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all duration-200 cursor-pointer ${
            inWishlist
              ? 'bg-rose-50 text-rose-600 shadow-sm'
              : 'bg-white/80 text-slate-500 hover:text-rose-600 hover:bg-white shadow-xs'
          }`}
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-200 ${
              inWishlist ? 'fill-rose-600 stroke-rose-600 scale-110' : 'hover:scale-110'
            }`}
          />
        </button>

        <Link to={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-108"
          />
        </Link>

        <Link
          to={`/product/${product.id}`}
          className="absolute inset-x-4 bottom-3 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 hidden sm:flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-900/90 text-white text-xs font-semibold backdrop-blur-xs hover:bg-slate-900"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quick View</span>
        </Link>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <Badge variant="slate" size="sm">
            {product.category}
          </Badge>
          <RatingStars
            rating={product.rating?.rate || 4.5}
            reviewCount={product.rating?.count}
            size="xs"
          />
        </div>

        <Link to={`/product/${product.id}`} className="group-hover:text-indigo-600 transition-colors">
          <h3 className="text-sm font-semibold text-slate-800 line-clamp-2 leading-snug mb-3">
            {product.title}
          </h3>
        </Link>

        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold text-slate-900 font-display">
                {formatCurrency(product.price)}
              </span>
              {product.discountPercentage > 0 && (
                <span className="text-xs text-slate-600 line-through">
                  {formatCurrency(discountInfo.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={addedAnim}
            className={`p-2.5 sm:px-3 sm:py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all duration-200 cursor-pointer shadow-xs ${
              addedAnim
                ? 'bg-emerald-600 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-md hover:shadow-indigo-500/20 active:scale-95'
            }`}
            aria-label="Add to cart"
          >
            {addedAnim ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span className="hidden sm:inline">Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
