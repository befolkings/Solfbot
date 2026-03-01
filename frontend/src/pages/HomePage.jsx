import React from 'react';
import { ShoppingBag, ArrowUpDown } from 'lucide-react';
import { useApp } from '../App';
import CategoryTabs from '../components/CategoryTabs';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const { products, activeCategory, setCurrentPage } = useApp();

  // Filter products based on category
  const filteredProducts = activeCategory === 'all' || activeCategory === 'foryou'
    ? products
    : products.filter(p => p.category === activeCategory);

  // For "foryou" show featured first
  const sortedProducts = activeCategory === 'foryou'
    ? [...filteredProducts].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    : filteredProducts;

  return (
    <div data-testid="home-page" className="animate-fade-in-up">
      {/* Orders Button */}
      <div className="px-6 pt-4">
        <button
          data-testid="orders-button"
          onClick={() => setCurrentPage('profile')}
          className="flex items-center gap-2 px-4 py-2.5 bg-gold text-white rounded-full text-sm font-semibold shadow-lg shadow-gold/30 hover:shadow-xl hover:shadow-gold/40 transition-all"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Rendelések</span>
        </button>
      </div>

      {/* Category Tabs */}
      <CategoryTabs />

      {/* Sort & Filter */}
      <div className="px-6 pb-4 flex items-center justify-between">
        <h2 className="font-display text-xl font-medium text-zinc-900">
          {activeCategory === 'foryou' ? 'Neked ajánljuk' : 
           activeCategory === 'all' ? 'Minden termék' :
           activeCategory === 'vehicles' ? 'Járművek' :
           activeCategory === 'parts' ? 'Alkatrészek' : 'Egyéb termékek'}
        </h2>
        <button 
          data-testid="sort-button"
          className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100 rounded-full transition-colors"
        >
          <ArrowUpDown className="w-4 h-4" />
          <span>Legújabb</span>
        </button>
      </div>

      {/* Products Grid */}
      <div className="px-6 pb-8">
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 stagger-children">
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
            <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8 text-zinc-400" />
            </div>
            <p className="text-zinc-500">Nincs termék ebben a kategóriában</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;