import React from 'react';
import { ShoppingBag, ArrowUpDown, TrendingUp, Flame } from 'lucide-react';
import { useApp } from '../App';
import CategoryTabs from '../components/CategoryTabs';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const { products, activeCategory, setCurrentPage } = useApp();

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

  return (
    <div data-testid="home-page">
      {/* Hero Section */}
      <div className="px-5 pt-6 pb-2">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">Üdvözlünk! 👋</h1>
            <p className="text-[var(--text-muted)] text-sm">Fedezd fel a legjobb ajánlatokat</p>
          </div>
          <button
            data-testid="orders-button"
            onClick={() => setCurrentPage('profile')}
            className="btn-gradient flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Rendelések</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="glass-light rounded-2xl p-4 text-center border border-[var(--border-color)]">
            <div className="text-2xl font-bold text-[var(--text-primary)] mb-0.5">2.4k</div>
            <div className="text-xs text-[var(--text-muted)]">Termék</div>
          </div>
          <div className="glass-light rounded-2xl p-4 text-center border border-[var(--border-color)]">
            <div className="text-2xl font-bold text-gradient mb-0.5">156</div>
            <div className="text-xs text-[var(--text-muted)]">Eladó</div>
          </div>
          <div className="glass-light rounded-2xl p-4 text-center border border-[var(--border-color)]">
            <div className="text-2xl font-bold pi-symbol mb-0.5">50k+</div>
            <div className="text-xs text-[var(--text-muted)]">Tranzakció</div>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <CategoryTabs />

      {/* Section Header */}
      <div className="px-5 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${currentCategory.color} flex items-center justify-center shadow-lg`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            {currentCategory.title}
          </h2>
        </div>
        <button 
          data-testid="sort-button"
          className="flex items-center gap-2 px-4 py-2 glass-light border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-secondary)] hover:border-[var(--accent-orange)] transition-colors"
        >
          <ArrowUpDown className="w-4 h-4" />
          <span>Legújabb</span>
        </button>
      </div>

      {/* Products Grid */}
      <div className="px-5 pb-8">
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 stagger">
            {sortedProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 glass-light border border-[var(--border-color)] rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-[var(--text-muted)]" />
            </div>
            <p className="text-[var(--text-muted)]">Nincs termék ebben a kategóriában</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;