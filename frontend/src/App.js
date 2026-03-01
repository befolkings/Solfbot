import React, { useState, createContext, useContext, useEffect, useRef } from 'react';
import '@/App.css';
import { products as initialProducts, categories } from './data/products';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import CartPage from './pages/CartPage';
import ProfilePage from './pages/ProfilePage';
import SellerPage from './pages/SellerPage';
import ChatPage from './pages/ChatPage';

export const AppContext = createContext();
export const useApp = () => useContext(AppContext);

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [showSearch, setShowSearch] = useState(false);
  const [theme, setTheme] = useState('light');
  const [navVisible, setNavVisible] = useState(true);
  const [userMode, setUserMode] = useState('buyer'); // 'buyer' or 'seller'
  const lastScrollY = useRef(0);
  const mainRef = useRef(null);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Handle scroll to hide/show nav
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setNavVisible(false);
      } else {
        setNavVisible(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const toggleFavorite = (productId) => {
    setFavorites(prev => 
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const contextValue = {
    products: initialProducts,
    categories,
    cart,
    favorites,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    currentPage,
    setCurrentPage,
    showSearch,
    setShowSearch,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    toggleFavorite,
    cartTotal,
    cartCount,
    theme,
    toggleTheme,
    navVisible,
    userMode,
    setUserMode
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'chat': return <ChatPage />;
      case 'cart': return <CartPage />;
      case 'profile': return <ProfilePage />;
      case 'seller': return <SellerPage />;
      case 'search': return <SearchPage />;
      default: return <HomePage />;
    }
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className={`min-h-screen ${theme === 'dark' ? 'gradient-bg-dark' : 'gradient-bg-light'} pb-24 relative overflow-hidden`}>
        {/* Animated background orbs (dark mode only) */}
        {theme === 'dark' && (
          <>
            <div className="hero-orb orb-1" />
            <div className="hero-orb orb-2" />
            <div className="hero-orb orb-3" />
          </>
        )}
        
        <Header />
        <main ref={mainRef} className="max-w-lg mx-auto relative z-10 pt-16">
          {renderPage()}
        </main>
        <BottomNav />
      </div>
    </AppContext.Provider>
  );
}

export default App;