import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Home, Search } from 'lucide-react';
import Button from '../components/common/Button';

const NotFound = () => {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
      <div className="relative mb-8 inline-block">
        <span className="text-8xl sm:text-9xl font-black text-indigo-100 font-display select-none">
          404
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-xl shadow-indigo-500/30">
            <ShoppingBag className="w-8 h-8 stroke-[2]" />
          </div>
        </div>
      </div>

      <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3">
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">
        The page you are looking for might have been moved, renamed, or is temporarily unavailable. Let's get you back on track!
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
        <Link to="/">
          <Button size="lg" variant="primary" icon={Home}>
            Back to Home
          </Button>
        </Link>

        <Link to="/shop">
          <Button size="lg" variant="outline" icon={Search}>
            Browse Full Shop
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
