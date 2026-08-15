import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({
  rating = 0,
  reviewCount = null,
  size = 'sm',
  showText = true,
  className = '',
}) => {
  const score = Number(rating) || 0;
  const fullStars = Math.floor(score);
  const hasHalfStar = score - fullStars >= 0.4;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  const starSizes = {
    xs: 'w-3 h-3',
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const textSizes = {
    xs: 'text-[11px]',
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const iconClass = starSizes[size] || starSizes.sm;

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <div className="flex items-center text-amber-400">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className={`${iconClass} fill-amber-400 stroke-amber-400`} />
        ))}
        {hasHalfStar && (
          <div className="relative">
            <Star className={`${iconClass} text-slate-200`} />
            <div className="absolute inset-0 overflow-hidden w-1/2">
              <Star className={`${iconClass} fill-amber-400 stroke-amber-400`} />
            </div>
          </div>
        )}
        {[...Array(Math.max(0, emptyStars))].map((_, i) => (
          <Star key={`empty-${i}`} className={`${iconClass} text-slate-200 fill-slate-100`} />
        ))}
      </div>

      {showText && (
        <span className={`font-medium text-slate-600 ${textSizes[size] || textSizes.sm}`}>
          <strong className="text-slate-800 font-semibold">{score.toFixed(1)}</strong>
          {reviewCount !== null && (
            <span className="text-slate-600 ml-1">({reviewCount})</span>
          )}
        </span>
      )}
    </div>
  );
};

export default RatingStars;
