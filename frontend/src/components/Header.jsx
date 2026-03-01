import React from 'react';
import { Search, Heart, ShoppingBag, Menu, Sun, Moon, Sparkles } from 'lucide-react';
import { useApp } from '../App';

const Header = () => {
  const { setCurrentPage, setShowSearch, favorites, cartCount, theme, toggleTheme } = useApp();

  return (
    <header 
      data-testid="header"
      className="sticky top-0 z-50 glass border-b border-[var(--border-color)]"
    >
      <div className="max-w-lg mx-auto px-5 py-4">
        <div className="flex items-center justify-between">
          {/* Menu & Logo */}
          <div className="flex items-center gap-3">
            <button 
              data-testid="menu-button"
              className="p-2.5 rounded-xl bg-[var(--bg-elevated)] hover:bg-[var(--accent-orange)] hover:text-white transition-all"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <button 
              data-testid="logo"
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-1.5 group"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:shadow-orange-500/50 transition-shadow">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-[var(--text-primary)]">Pi</span>
                <span className="text-gradient">Verse</span>
              </span>
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            {/* Theme Toggle */}
            <button 
              data-testid="theme-toggle"
              onClick={toggleTheme}
              className="theme-toggle p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] transition-all"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-[var(--text-secondary)]" />
              ) : (
                <Sun className="w-5 h-5 text-orange-400" />
              )}
            </button>

            <button 
              data-testid="search-button"
              onClick={() => {
                setCurrentPage('search');
                setShowSearch(true);
              }}
              className="p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] transition-all group"
            >
              <Search className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--accent-orange)] transition-colors" />
            </button>
            
            <button 
              data-testid="favorites-button"
              className="p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] transition-all relative group"
            >
              <Heart className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-red-500 transition-colors" />
              {favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg shadow-orange-500/50">
                  {favorites.length}
                </span>
              )}
            </button>
            
            <button 
              data-testid="cart-header-button"
              onClick={() => setCurrentPage('cart')}
              className="p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] transition-all relative group"
            >
              <ShoppingBag className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--accent-orange)] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg shadow-orange-500/50 badge-pulse">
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