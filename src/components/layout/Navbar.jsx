import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  Package,
  Layers,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const CATEGORY_LINKS = [
  { name: 'All Products', path: '/shop' },
  { name: 'Electronics', path: '/shop?category=electronics' },
  { name: 'Jewelry', path: '/shop?category=jewelry' },
  { name: "Men's Clothing", path: "/shop?category=men's clothing" },
  { name: "Women's Clothing", path: "/shop?category=women's clothing" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  // Close mobile menu & dropdowns on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoryDropdownOpen(false);
  }, [location.pathname, location.search]);

  // Handle scroll detection for glass border enhancement
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors duration-200 ${
      isActive
        ? 'text-indigo-600 font-bold'
        : 'text-slate-600 hover:text-indigo-600'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled ? 'glass-nav shadow-sm py-3' : 'bg-white/95 backdrop-blur-md border-b border-slate-100 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
              <ShoppingBag className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight font-display text-slate-900 leading-none">
                Shop<span className="text-indigo-600">Sphere</span>
              </span>
              <span className="text-[10px] uppercase tracking-wider text-slate-600 font-bold mt-0.5">
                Modern Retail
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/shop" className={navLinkClass}>
              Shop
            </NavLink>

            {/* Categories Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                onMouseEnter={() => setCategoryDropdownOpen(true)}
                className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors py-1 cursor-pointer"
              >
                <span>Categories</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${categoryDropdownOpen ? 'rotate-180 text-indigo-600' : ''}`} />
              </button>

              {categoryDropdownOpen && (
                <div
                  onMouseLeave={() => setCategoryDropdownOpen(false)}
                  className="absolute top-full left-0 mt-1 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  {CATEGORY_LINKS.map((cat, idx) => (
                    <Link
                      key={idx}
                      to={cat.path}
                      className="flex items-center px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                      onClick={() => setCategoryDropdownOpen(false)}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/orders" className={navLinkClass}>
              My Orders
            </NavLink>
          </nav>

          {/* Search Bar (Desktop) */}
          <div className="hidden lg:flex items-center flex-1 max-w-xs mx-4">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, brands..."
                className="w-full bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-xs sm:text-sm pl-9 pr-4 py-2 rounded-xl border border-transparent focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </form>
          </div>

          {/* Action Icons (Wishlist, Cart, Mobile toggle) */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="relative p-2.5 rounded-xl text-slate-600 hover:text-rose-600 hover:bg-rose-50/60 transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center animate-in zoom-in-50 duration-200 shadow-sm shadow-rose-500/40">
                  {wishlistCount > 9 ? '9+' : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link
              to="/cart"
              className="relative flex items-center gap-2 p-2 sm:px-3 sm:py-2 rounded-xl bg-indigo-50/80 hover:bg-indigo-100 text-indigo-700 font-semibold text-sm transition-all duration-200 border border-indigo-100/80"
              aria-label="Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center animate-in zoom-in-50 duration-200">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline text-xs font-bold tracking-tight">
                Cart {cartCount > 0 ? `(${cartCount})` : ''}
              </span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input (Visible on small screens) */}
        <div className="lg:hidden mt-3 pt-2 border-t border-slate-100">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-slate-100 text-sm pl-9 pr-4 py-2 rounded-xl border border-transparent focus:bg-white focus:border-indigo-500 outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </form>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[115px] z-50 bg-slate-900/40 backdrop-blur-xs md:hidden animate-in fade-in duration-200">
          <div className="bg-white border-b border-slate-200 px-6 py-6 space-y-4 max-h-[80vh] overflow-y-auto shadow-2xl">
            <nav className="flex flex-col space-y-3 font-semibold text-base">
              <NavLink
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg text-slate-800 hover:bg-slate-100 hover:text-indigo-600"
              >
                Home
              </NavLink>
              <NavLink
                to="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg text-slate-800 hover:bg-slate-100 hover:text-indigo-600"
              >
                Shop All Products
              </NavLink>
              <NavLink
                to="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg text-slate-800 hover:bg-slate-100 hover:text-indigo-600 flex items-center justify-between"
              >
                <span>Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="px-2 py-0.5 text-xs bg-rose-100 text-rose-700 rounded-full font-bold">
                    {wishlistCount}
                  </span>
                )}
              </NavLink>
              <NavLink
                to="/orders"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg text-slate-800 hover:bg-slate-100 hover:text-indigo-600 flex items-center gap-2"
              >
                <Package className="w-4 h-4" />
                <span>My Orders</span>
              </NavLink>
            </nav>

            <div className="pt-4 border-t border-slate-100">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600 px-3 mb-2">
                Explore Categories
              </p>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORY_LINKS.slice(1).map((cat, idx) => (
                  <Link
                    key={idx}
                    to={cat.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 text-xs font-semibold text-slate-700 transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
