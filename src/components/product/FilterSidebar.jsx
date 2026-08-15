import React from 'react';
import { Filter, X, RotateCcw, Check, Star } from 'lucide-react';
import Button from '../common/Button';

const CATEGORIES = [
  { id: 'all', label: 'All Categories' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'jewelry', label: 'Jewelry' },
  { id: "men's clothing", label: "Men's Clothing" },
  { id: "women's clothing", label: "Women's Clothing" },
];

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-25', label: 'Under $25', min: 0, max: 25 },
  { id: '25-50', label: '$25 to $50', min: 25, max: 50 },
  { id: '50-100', label: '$50 to $100', min: 50, max: 100 },
  { id: 'above-100', label: 'Over $100', min: 100, max: Infinity },
];

const RATING_OPTIONS = [
  { id: 0, label: 'All Ratings' },
  { id: 4, label: '4.0 & above', stars: 4 },
  { id: 3, label: '3.0 & above', stars: 3 },
  { id: 2, label: '2.0 & above', stars: 2 },
];

const FilterSidebar = ({
  selectedCategory = 'all',
  onSelectCategory,
  selectedPriceRange = 'all',
  onSelectPriceRange,
  selectedRating = 0,
  onSelectRating,
  onResetFilters,
  isMobile = false,
  onCloseMobile,
}) => {
  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedPriceRange !== 'all' ||
    selectedRating !== 0;

  return (
    <div className={`flex flex-col gap-6 ${isMobile ? 'p-6' : 'w-full'}`}>
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-indigo-600" />
          <h3 className="font-bold text-slate-900 text-base">Filters</h3>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        )}

        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
            aria-label="Close filter drawer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
          Category
        </h4>
        <div className="space-y-1.5">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span>{cat.label}</span>
                {isSelected && <Check className="w-4 h-4 text-indigo-600" />}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
          Price Range
        </h4>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => {
            const isSelected = selectedPriceRange === range.id;
            return (
              <button
                key={range.id}
                type="button"
                onClick={() => onSelectPriceRange(range.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span>{range.label}</span>
                {isSelected && <Check className="w-4 h-4 text-indigo-600" />}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
          Minimum Rating
        </h4>
        <div className="space-y-1.5">
          {RATING_OPTIONS.map((rate) => {
            const isSelected = selectedRating === rate.id;
            return (
              <button
                key={rate.id}
                type="button"
                onClick={() => onSelectRating(rate.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {rate.stars ? (
                    <div className="flex items-center text-amber-400">
                      {[...Array(rate.stars)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                      ))}
                      <span className="ml-1 text-slate-700 font-semibold">{rate.label}</span>
                    </div>
                  ) : (
                    <span>{rate.label}</span>
                  )}
                </div>
                {isSelected && <Check className="w-4 h-4 text-indigo-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {isMobile && (
        <div className="pt-4 border-t border-slate-200 mt-auto">
          <Button fullWidth size="lg" onClick={onCloseMobile}>
            Apply Filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default FilterSidebar;
