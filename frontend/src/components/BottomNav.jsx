import React from 'react';
import { Home, MessageCircle, ShoppingCart, User, Store, Plus } from 'lucide-react';
import { useApp } from '../App';

const BottomNav = () => {
  const { currentPage, setCurrentPage, cartCount, navVisible, userMode } = useApp();

  // Different nav items based on user mode
  const buyerNavItems = [
    { id: 'home', icon: Home, label: 'F\u0151oldal' },
    { id: 'chat', icon: MessageCircle, label: 'Chat' },
    { id: 'cart', icon: ShoppingCart, label: 'Kos\u00e1r', badge: cartCount },
    { id: 'profile', icon: User, label: 'Profil' },
    { id: 'seller', icon: Store, label: 'Elad\u00f3' }
  ];

  const sellerNavItems = [
    { id: 'home', icon: Home, label: 'F\u0151oldal' },
    { id: 'chat', icon: MessageCircle, label: 'Chat' },
    { id: 'add', icon: Plus, label: 'Hozz\u00e1ad', isAdd: true },
    { id: 'profile', icon: User, label: 'Profil' },
    { id: 'seller', icon: Store, label: 'Elad\u00f3' }
  ];

  const navItems = userMode === 'seller' ? sellerNavItems : buyerNavItems;

  const handleNavClick = (item) => {
    if (item.isAdd) {
      // Navigate to seller page for adding product
      setCurrentPage('seller');
    } else {
      setCurrentPage(item.id);
    }
  };

  return (
    <nav 
      data-testid="bottom-nav"
      className={`fixed bottom-0 left-0 right-0 z-50 bottom-nav-container ${
        navVisible ? 'nav-visible' : 'nav-hidden'
      }`}
    >
      <div className="max-w-lg mx-auto px-4">
        <div className="glass rounded-t-2xl shadow-2xl border-t border-x border-[var(--border-color)] px-2 py-2 safe-bottom">
          <div className="flex justify-between items-center">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.isAdd ? false : currentPage === item.id;
              const isAddButton = item.isAdd;
              
              return (
                <button
                  key={item.id}
                  data-testid={`nav-${item.id}`}
                  onClick={() => handleNavClick(item)}
                  className={`nav-item relative flex flex-col items-center gap-1 px-4 py-3 rounded-xl transition-all ${
                    isAddButton
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30 -mt-4 scale-110'
                      : isActive 
                        ? 'active' 
                        : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                  }`}
                >
                  <div className="relative">
                    <Icon 
                      className={`w-5 h-5 transition-all duration-300 ${
                        isAddButton ? 'text-white' :
                        isActive ? 'text-[var(--accent-orange)] scale-110' : ''
                      }`} 
                      strokeWidth={isActive || isAddButton ? 2.5 : 2}
                    />
                    {item.badge > 0 && !isAddButton && (
                      <span className="absolute -top-2 -right-3 min-w-[18px] h-[18px] bg-gradient-to-r from-orange-500 to-orange-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-lg shadow-orange-500/50">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className={`text-[10px] font-medium transition-all ${
                    isAddButton ? 'text-white opacity-100' :
                    isActive ? 'text-[var(--accent-orange)] opacity-100' : 'opacity-0'
                  }`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;