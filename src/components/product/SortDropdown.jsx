import React from 'react';
import { ArrowUpDown } from 'lucide-react';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured / Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'name-asc', label: 'Alphabetical (A - Z)' },
  { value: 'name-desc', label: 'Alphabetical (Z - A)' },
];

const SortDropdown = ({ value = 'featured', onChange, className = '' }) => {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <div className="absolute left-3 text-slate-400 pointer-events-none flex items-center gap-1.5">
        <ArrowUpDown className="w-3.5 h-3.5" />
      </div>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 pl-8 pr-8 py-2.5 rounded-xl hover:border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all cursor-pointer shadow-2xs"
        aria-label="Sort products by"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SortDropdown;
