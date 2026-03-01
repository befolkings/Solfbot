import React from 'react';
import { Home, Search, ShoppingCart, User, Store } from 'lucide-react';
import { useApp } from '../App';

const BottomNav = () => {
  const { currentPage, setCurrentPage, cartCount } = useApp();

  const navItems = [
    { id: 'home', icon: Home, label: 'Főoldal' },
    { id: 'search', icon: Search, label: 'Keresés' },
    { id: 'cart', icon: ShoppingCart, label: 'Kosár', badge: cartCount },
    { id: 'profile', icon: User, label: 'Profil' },
    { id: 'seller', icon: Store, label: 'Eladó' }
  ];

  return (
    <nav 
      data-testid="bottom-nav"
      className="fixed bottom-4 left-4 right-4 max-w-lg mx-auto z-50"
    >
      <div className="glass rounded-2xl shadow-2xl shadow-black/50 border border-white/10 px-2 py-2">
        <div className="flex justify-between items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                data-testid={`nav-${item.id}`}
                onClick={() => setCurrentPage(item.id)}
                className={`nav-item relative flex flex-col items-center gap-1 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? 'active bg-white/10' 
                    : 'text-white/40 hover:text-white/70 hover:bg-white/5'
                }`}
              >
                <div className="relative">
                  <Icon 
                    className={`w-5 h-5 transition-all duration-300 ${
                      isActive ? 'text-white scale-110' : ''
                    }`} 
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  {item.badge > 0 && (
                    <span className="absolute -top-2 -right-3 min-w-[18px] h-[18px] bg-gradient-to-r from-violet-500 to-pink-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-lg shadow-violet-500/50">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] font-medium transition-all ${
                  isActive ? 'text-white opacity-100' : 'opacity-0'
                }`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;