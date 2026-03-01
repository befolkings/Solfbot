import React, { useState, useEffect, useRef } from 'react';
import { Search, X, TrendingUp, Clock, Sparkles } from 'lucide-react';
import { useApp } from '../App';
import ProductCard from '../components/ProductCard';

const SearchPage = () => {
  const { products } = useApp();
  const [localQuery, setLocalQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filteredProducts = localQuery.trim()
    ? products.filter(p => 
        p.title.toLowerCase().includes(localQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(localQuery.toLowerCase()) ||
        p.seller.name.toLowerCase().includes(localQuery.toLowerCase())
      )
    : [];

  const popularSearches = [
    { term: 'Sport autó', icon: '🏎️' },
    { term: 'Vintage', icon: '🎸' },
    { term: 'Alkatrész', icon: '🔧' },
    { term: 'Bútor', icon: '🛋️' }
  ];

  const recentSearches = ['BMW', 'Fejhallgató', 'Design'];

  return (
    <div data-testid="search-page" className="px-5 py-6">
      {/* Search Input */}
      <div className="relative mb-8">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
          <Search className="w-5 h-5 text-white" />
        </div>
        <input
          ref={inputRef}
          type="text"
          data-testid="search-input"
          placeholder="Mit keresel ma?"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          className="search-input w-full pl-16 pr-12 py-5 rounded-2xl focus:outline-none transition-all text-lg"
        />
        {localQuery && (
          <button
            data-testid="clear-search"
            onClick={() => setLocalQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-[var(--bg-elevated)] rounded-full flex items-center justify-center hover:bg-[var(--accent-orange)] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {localQuery.trim() ? (
        <div className="animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-[var(--accent-orange)]" />
            <span className="text-[var(--text-secondary)]">
              <span className="text-[var(--text-primary)] font-semibold">{filteredProducts.length}</span> találat
            </span>
          </div>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 stagger">
              {filteredProducts.map((product, index) => (
                <ProductCard 
                  key={product.id} 
                  product={product}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-24 h-24 glass-light border border-[var(--border-color)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-[var(--text-muted)]" />
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">Nincs találat</h3>
              <p className="text-[var(--text-muted)]">Próbálj más kulcsszavakkal keresni</p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-8 animate-slide-up">
          {/* Recent Searches */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-[var(--text-muted)]" />
              <span className="font-semibold text-[var(--text-secondary)]">Legutóbbi keresések</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => setLocalQuery(term)}
                  className="px-4 py-2.5 glass-light border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-secondary)] hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)] transition-all"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Popular Searches */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[var(--accent-orange)]" />
              <span className="font-semibold text-[var(--text-primary)]">Népszerű keresések</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {popularSearches.map((item, index) => (
                <button
                  key={item.term}
                  data-testid={`popular-search-${item.term}`}
                  onClick={() => setLocalQuery(item.term)}
                  className="glass-light border border-[var(--border-color)] rounded-2xl p-4 text-left hover:border-[var(--accent-orange)] transition-all group opacity-0 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-[var(--text-primary)] font-medium group-hover:text-[var(--accent-orange)] transition-colors">{item.term}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;