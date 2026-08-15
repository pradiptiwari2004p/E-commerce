import React from 'react';
import ProductCard from './ProductCard';
import { ProductGridSkeleton } from './ProductSkeleton';
import EmptyState from '../common/EmptyState';
import { PackageSearch, AlertCircle } from 'lucide-react';
import Button from '../common/Button';

const ProductGrid = ({
  products = [],
  loading = false,
  error = null,
  onRetry,
  onResetFilters,
  skeletonCount = 8,
  emptyTitle = 'No Products Found',
  emptyDescription = 'We could not find any products matching your selected criteria. Try adjusting your filters or search terms.',
}) => {
  if (loading) {
    return <ProductGridSkeleton count={skeletonCount} />;
  }

  if (error) {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center max-w-md mx-auto my-8">
        <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-rose-900 mb-1">Unable to Load Products</h3>
        <p className="text-sm text-rose-700 mb-4">{error}</p>
        {onRetry && (
          <Button variant="danger" size="md" onClick={onRetry}>
            Try Again
          </Button>
        )}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={PackageSearch}
        title={emptyTitle}
        description={emptyDescription}
        actionText={onResetFilters ? 'Clear All Filters' : 'Explore All Products'}
        actionLink={!onResetFilters ? '/shop' : undefined}
        onAction={onResetFilters}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
