import React from 'react';

export const ProductSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col h-full shadow-xs overflow-hidden">
      <div className="w-full aspect-square rounded-xl skeleton-shimmer mb-4" />
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="h-4 w-20 rounded-md skeleton-shimmer" />
        <div className="h-4 w-12 rounded-md skeleton-shimmer" />
      </div>
      <div className="h-5 w-full rounded-md skeleton-shimmer mb-2" />
      <div className="h-5 w-2/3 rounded-md skeleton-shimmer mb-4" />
      <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="h-6 w-16 rounded-md skeleton-shimmer" />
        <div className="h-9 w-24 rounded-xl skeleton-shimmer" />
      </div>
    </div>
  );
};

export const ProductGridSkeleton = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[...Array(count)].map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  );
};

export default ProductSkeleton;
