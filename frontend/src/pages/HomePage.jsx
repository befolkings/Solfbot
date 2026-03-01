import React, { useState } from 'react';
import { ShoppingBag, ArrowUpDown, TrendingUp, Flame, Info, X, Package, Users, Repeat, Star, PackagePlus, Store, ClipboardList } from 'lucide-react';
import { useApp } from '../App';
import CategoryTabs from '../components/CategoryTabs';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const { products, activeCategory, setCurrentPage, userMode, setUserMode } = useApp();
  const [showCategoryInfo, setShowCategoryInfo] = useState(false);

  const filteredProducts = activeCategory === 'all' || activeCategory === 'foryou'
    ? products
    : products.filter(p => p.category === activeCategory);

  const sortedProducts = activeCategory === 'foryou'
    ? [...filteredProducts].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    : filteredProducts;

  const categoryTitles = {
    foryou: { title: 'Neked ajánljuk', icon: Flame, color: 'from-orange-500 to-red-500' },
    all: { title: 'Minden termék', icon: TrendingUp, color: 'from-orange-500 to-orange-600' },
    vehicles: { title: 'Járművek', icon: TrendingUp, color: 'from-orange-400 to-orange-600' },
    parts: { title: 'Alkatrészek', icon: TrendingUp, color: 'from-orange-500 to-amber-500' },
    general: { title: 'Egyéb termékek', icon: TrendingUp, color: 'from-orange-600 to-red-500' }
  };

  const currentCategory = categoryTitles[activeCategory] || categoryTitles.all;
  const Icon = currentCategory.icon;

  // Calculate category statistics
  const categoryStats = {
    productCount: filteredProducts.length,
    totalValue: filteredProducts.reduce((sum, p) => sum + p.price, 0),
    featuredCount: filteredProducts.filter(p => p.featured).length,
    sellerCount: [...new Set(filteredProducts.map(p => p.seller.name))].length,
    avgPrice: filteredProducts.length > 0 
      ? Math.round(filteredProducts.reduce((sum, p) => sum + p.price, 0) / filteredProducts.length)
      : 0,
    transactions: activeCategory === 'all' ? 1247 
      : activeCategory === 'foryou' ? 892
      : activeCategory === 'vehicles' ? 456
      : activeCategory === 'parts' ? 234
      : 189,
    sales: activeCategory === 'all' ? 3420
      : activeCategory === 'foryou' ? 2150
      : activeCategory === 'vehicles' ? 890
      : activeCategory === 'parts' ? 567
      : 423
  };

  return (
    <div data-testid="home-page">
      {/* Top Bar - Toggle & Orders Button */}
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-center justify-between">
          {/* Mode Toggle & Add Product */}
          <div className="flex items-center gap-3">
            {/* Single Toggle Button */}
            <button
              data-testid="mode-toggle"
              onClick={() => setUserMode(userMode === 'buyer' ? 'seller' : 'buyer')}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-color)] hover:border-[var(--accent-orange)] transition-all"
            >
              {/* Buyer Icon */}
              <div className={`p-2 rounded-lg transition-all ${
                userMode === 'buyer'
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-transparent text-[var(--text-muted)]'
              }`}>
                <ShoppingBag className="w-5 h-5" />
              </div>
              
              {/* Toggle Indicator */}
              <div className="w-12 h-7 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] p-1 relative">
                <div className={`w-5 h-5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 shadow-md transition-transform duration-300 ${
                  userMode === 'seller' ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </div>
              
              {/* Seller Icon */}
              <div className={`p-2 rounded-lg transition-all ${
                userMode === 'seller'
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-transparent text-[var(--text-muted)]'
              }`}>
                <Store className="w-5 h-5" />
              </div>
            </button>
            
            {/* Add Product Icon */}
            <button
              data-testid="add-product-button"
              onClick={() => setCurrentPage('seller')}
              className="p-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--text-muted)] hover:bg-[var(--accent-orange)] hover:text-white hover:border-[var(--accent-orange)] transition-all"
            >
              <PackagePlus className="w-5 h-5" />
            </button>
          </div>

          {/* Orders Button */}
          <button
            data-testid="orders-button"
            onClick={() => setCurrentPage('profile')}
            className="btn-gradient flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold"
          >
            <ClipboardList className="w-4 h-4" />
            <span>Rendelések</span>
          </button>
        </div>
      </div>

      {/* Category Tabs - Moved up */}
      <CategoryTabs />

      {/* Section Header with Info Button - Compact */}
      <div className="px-5 pb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${currentCategory.color} flex items-center justify-center shadow-md`}>
            <Icon className="w-4 h-4 text-white" />
          </div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            {currentCategory.title}
          </h2>
          {/* Info Button */}
          <button
            data-testid="category-info-button"
            onClick={() => setShowCategoryInfo(true)}
            className="w-7 h-7 rounded-full bg-[var(--bg-elevated)] hover:bg-[var(--accent-orange)] hover:text-white flex items-center justify-center transition-all border border-[var(--border-color)]"
          >
            <Info className="w-3.5 h-3.5" />
          </button>
        </div>
        <button 
          data-testid="sort-button"
          className="flex items-center gap-1.5 px-3 py-1.5 glass-light border border-[var(--border-color)] rounded-lg text-xs text-[var(--text-secondary)] hover:border-[var(--accent-orange)] transition-colors"
        >
          <ArrowUpDown className="w-3.5 h-3.5" />
          <span>Legújabb</span>
        </button>
      </div>

      {/* Products Grid */}
      <div className="px-5 pb-8">
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 stagger">
            {sortedProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 glass-light border border-[var(--border-color)] rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8 text-[var(--text-muted)]" />
            </div>
            <p className="text-[var(--text-muted)]">Nincs termék ebben a kategóriában</p>
          </div>
        )}
      </div>

      {/* Category Info Modal */}
      {showCategoryInfo && (
        <div 
          data-testid="category-info-modal"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={() => setShowCategoryInfo(false)}
        >
          {/* Backdrop */}
          <div 
            data-testid="category-info-backdrop"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          {/* Modal Content */}
          <div 
            className="relative bg-[var(--bg-card)] border border-[var(--border-color)] rounded-3xl p-6 w-full max-w-sm shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              data-testid="close-category-modal"
              onClick={() => setShowCategoryInfo(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[var(--bg-elevated)] hover:bg-[var(--accent-orange)] hover:text-white flex items-center justify-center transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${currentCategory.color} flex items-center justify-center shadow-lg`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {currentCategory.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)]">Kategória statisztikák</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-[var(--bg-elevated)] rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-5 h-5 text-[var(--accent-orange)]" />
                  <span className="text-xs text-[var(--text-muted)]">Termékek</span>
                </div>
                <div className="text-2xl font-bold text-[var(--text-primary)]">
                  {categoryStats.productCount}
                </div>
              </div>

              <div className="bg-[var(--bg-elevated)] rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-blue-500" />
                  <span className="text-xs text-[var(--text-muted)]">Eladók</span>
                </div>
                <div className="text-2xl font-bold text-[var(--text-primary)]">
                  {categoryStats.sellerCount}
                </div>
              </div>

              <div className="bg-[var(--bg-elevated)] rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Repeat className="w-5 h-5 text-green-500" />
                  <span className="text-xs text-[var(--text-muted)]">Tranzakciók</span>
                </div>
                <div className="text-2xl font-bold text-[var(--text-primary)]">
                  {categoryStats.transactions}
                </div>
              </div>

              <div className="bg-[var(--bg-elevated)] rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-purple-500" />
                  <span className="text-xs text-[var(--text-muted)]">Eladások</span>
                </div>
                <div className="text-2xl font-bold text-[var(--text-primary)]">
                  {categoryStats.sales}
                </div>
              </div>
            </div>

            {/* Additional Stats */}
            <div className="bg-[var(--bg-elevated)] rounded-2xl p-4 mb-6">
              <h4 className="font-semibold text-[var(--text-primary)] mb-3">Ár információk</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[var(--text-muted)]">Átlagár</span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[var(--text-primary)]">{categoryStats.avgPrice}</span>
                    <span className="pi-symbol text-sm">π</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[var(--text-muted)]">Összérték</span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[var(--text-primary)]">{categoryStats.totalValue}</span>
                    <span className="pi-symbol text-sm">π</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[var(--text-muted)]">Kiemelt termékek</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-orange-400" fill="currentColor" />
                    <span className="font-bold text-[var(--text-primary)]">{categoryStats.featuredCount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setShowCategoryInfo(false)}
              className="btn-gradient w-full py-4 rounded-2xl font-bold"
            >
              Bezárás
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;