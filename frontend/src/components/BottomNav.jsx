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
      className="fixed bottom-6 left-4 right-4 max-w-lg mx-auto"
    >
      <div className="glass-strong rounded-full shadow-2xl shadow-zinc-200/50 border border-white/50 px-4 py-3">
        <div className="flex justify-between items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                data-testid={`nav-${item.id}`}
                onClick={() => setCurrentPage(item.id)}
                className={`nav-item relative flex flex-col items-center gap-1 px-4 py-2 rounded-full transition-all ${
                  isActive 
                    ? 'text-gold' 
                    : 'text-zinc-400 hover:text-zinc-600'
                }`}
              >
                <div className="relative">
                  <Icon 
                    className={`w-5 h-5 transition-transform ${
                      isActive ? 'scale-110' : ''
                    }`} 
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  {item.badge > 0 && (
                    <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] bg-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] font-medium ${
                  isActive ? 'opacity-100' : 'opacity-0'
                } transition-opacity`}>
                  {item.label}
                </span>
                {isActive && (
                  <span className="absolute -bottom-1 w-1 h-1 bg-gold rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;