import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import { getProducts } from '../services/productService';
import ProductGrid from '../components/product/ProductGrid';
import FilterSidebar from '../components/product/FilterSidebar';
import SortDropdown from '../components/product/SortDropdown';
import SearchBar from '../components/product/SearchBar';
import Breadcrumbs from '../components/common/Breadcrumbs';

const PRICE_MAP = {
  'all': { min: 0, max: Infinity, label: 'All Prices' },
  'under-25': { min: 0, max: 25, label: 'Under $25' },
  '25-50': { min: 25, max: 50, label: '$25 - $50' },
  '50-100': { min: 50, max: 100, label: '$50 - $100' },
  'above-100': { min: 100, max: Infinity, label: 'Above $100' },
};

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryParam = searchParams.get('category') || 'all';
  const searchParam = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [selectedRating, setSelectedRating] = useState(0);
  const [sortBy, setSortBy] = useState('featured');

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const urlCategory = searchParams.get('category') || 'all';
    const urlSearch = searchParams.get('search') || '';
    setSelectedCategory(urlCategory);
    setSearchQuery(urlSearch);
  }, [searchParams]);

  const fetchProductList = async () => {
    try {
      setLoading(true);
      setError(null);

      const priceConfig = PRICE_MAP[selectedPriceRange] || PRICE_MAP['all'];

      const data = await getProducts({
        category: selectedCategory === 'all' ? null : selectedCategory,
        search: searchQuery,
        sort: sortBy,
        minPrice: priceConfig.min,
        maxPrice: priceConfig.max,
        minRating: selectedRating,
      });

      setProducts(data);
    } catch (err) {
      setError('Unable to load products. Please verify your connection or try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductList();
  }, [selectedCategory, searchQuery, selectedPriceRange, selectedRating, sortBy]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setSearchParams((prev) => {
      const updated = new URLSearchParams(prev);
      if (catId === 'all') {
        updated.delete('category');
      } else {
        updated.set('category', catId);
      }
      return updated;
    });
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setSearchParams((prev) => {
      const updated = new URLSearchParams(prev);
      if (!query.trim()) {
        updated.delete('search');
      } else {
        updated.set('search', query.trim());
      }
      return updated;
    });
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedPriceRange('all');
    setSelectedRating(0);
    setSortBy('featured');
    setSearchParams({});
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    selectedPriceRange !== 'all' ||
    selectedRating !== 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <Breadcrumbs
        items={[
          { label: 'Shop', path: '/shop' },
          ...(selectedCategory !== 'all' ? [{ label: selectedCategory }] : []),
        ]}
        className="mb-6"
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {selectedCategory !== 'all' ? (
              <span className="capitalize">{selectedCategory}</span>
            ) : (
              'All Products'
            )}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {loading
              ? 'Loading products...'
              : `Showing ${products.length} ${products.length === 1 ? 'result' : 'products'}`}
          </p>
        </div>

        <div className="flex items-center flex-wrap gap-3">
          <div className="w-full sm:w-64">
            <SearchBar
              value={searchQuery}
              onChange={handleSearchChange}
              onSearch={handleSearchChange}
              placeholder="Search catalog..."
            />
          </div>

          <SortDropdown value={sortBy} onChange={setSortBy} />

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer shadow-2xs"
          >
            <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
            <span>Filters</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-indigo-600" />
            )}
          </button>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex items-center flex-wrap gap-2 mb-6 p-3 rounded-xl bg-slate-100/70 text-xs">
          <span className="font-bold text-slate-700 mr-1">Active Filters:</span>

          {searchQuery && (
            <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-slate-800 font-medium">
              Search: "{searchQuery}"
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="hover:text-rose-600 ml-1 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedCategory !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-slate-800 font-medium capitalize">
              Category: {selectedCategory}
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className="hover:text-rose-600 ml-1 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedPriceRange !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-slate-800 font-medium">
              Price: {PRICE_MAP[selectedPriceRange]?.label}
              <button
                type="button"
                onClick={() => setSelectedPriceRange('all')}
                className="hover:text-rose-600 ml-1 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedRating > 0 && (
            <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-slate-800 font-medium">
              Rating: {selectedRating}.0★ & up
              <button
                type="button"
                onClick={() => setSelectedRating(0)}
                className="hover:text-rose-600 ml-1 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          <button
            type="button"
            onClick={handleResetFilters}
            className="text-xs font-semibold text-rose-600 hover:text-rose-700 ml-auto flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear All</span>
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
            <FilterSidebar
              selectedCategory={selectedCategory}
              onSelectCategory={handleCategoryChange}
              selectedPriceRange={selectedPriceRange}
              onSelectPriceRange={setSelectedPriceRange}
              selectedRating={selectedRating}
              onSelectRating={setSelectedRating}
              onResetFilters={handleResetFilters}
            />
          </div>
        </aside>

        <main className="lg:col-span-9">
          <ProductGrid
            products={products}
            loading={loading}
            error={error}
            onRetry={fetchProductList}
            onResetFilters={hasActiveFilters ? handleResetFilters : undefined}
            emptyTitle={searchQuery ? `No results for "${searchQuery}"` : 'No Products Found'}
            emptyDescription={
              searchQuery
                ? 'We could not find matching products for your search. Try checking your spelling or adjusting filters.'
                : 'No products match your selected filter criteria. Try clearing some filters.'
            }
          />
        </main>
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-xs bg-white h-full shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300">
            <FilterSidebar
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => {
                handleCategoryChange(cat);
              }}
              selectedPriceRange={selectedPriceRange}
              onSelectPriceRange={setSelectedPriceRange}
              selectedRating={selectedRating}
              onSelectRating={setSelectedRating}
              onResetFilters={handleResetFilters}
              isMobile={true}
              onCloseMobile={() => setMobileFiltersOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Shop;
