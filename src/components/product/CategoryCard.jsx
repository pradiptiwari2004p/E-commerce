import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(category.id)}`}
      className="group relative rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col h-64 border border-slate-200"
    >
      <img
        src={category.image}
        alt={category.name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/40 to-transparent" />

      <div className="relative z-10 mt-auto p-5 text-white flex flex-col">
        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 mb-1">
          {category.itemCount} Curated Items
        </span>
        <h3 className="text-xl font-bold font-display text-white group-hover:text-indigo-200 transition-colors mb-1">
          {category.name}
        </h3>
        <p className="text-xs text-slate-300 line-clamp-1 mb-3">
          {category.description}
        </p>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-white group-hover:translate-x-1 transition-transform">
          <span>Explore Collection</span>
          <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
