import React from 'react';
import { Search, Heart, ShoppingBag, Menu, Globe } from 'lucide-react';
import { useApp } from '../App';

const Header = () => {
  const { setCurrentPage, setShowSearch, favorites, cartCount } = useApp();

  return (
    <header 
      data-testid="header"
      className="sticky top-0 z-40 w-full glass-strong border-b border-zinc-100"
    >
      <div className="max-w-lg mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Menu & Logo */}
          <div className="flex items-center gap-4">
            <button 
              data-testid="menu-button"
              className="p-2 -ml-2 hover:bg-zinc-100 rounded-full transition-colors"
            >
              <Menu className="w-5 h-5 text-zinc-700" />
            </button>
            
            <button 
              data-testid="logo"
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-1"
            >
              <span className="font-display text-xl font-semibold text-zinc-900">Pi</span>
              <span className="font-display text-xl font-medium text-gold">Verse</span>
              <span className="font-display text-xl text-zinc-400">Mart</span>
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button 
              data-testid="language-selector"
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-100 rounded-full transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>HU</span>
            </button>
            
            <button 
              data-testid="search-button"
              onClick={() => {
                setCurrentPage('search');
                setShowSearch(true);
              }}
              className="p-2.5 hover:bg-zinc-100 rounded-full transition-colors"
            >
              <Search className="w-5 h-5 text-zinc-700" />
            </button>
            
            <button 
              data-testid="favorites-button"
              className="p-2.5 hover:bg-zinc-100 rounded-full transition-colors relative"
            >
              <Heart className="w-5 h-5 text-zinc-700" />
              {favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>
            
            <button 
              data-testid="cart-header-button"
              onClick={() => setCurrentPage('cart')}
              className="p-2.5 hover:bg-zinc-100 rounded-full transition-colors relative"
            >
              <ShoppingBag className="w-5 h-5 text-zinc-700" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center badge-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;