import React, { useState, useEffect, useRef } from 'react';
import { Search, X, TrendingUp } from 'lucide-react';
import { useApp } from '../App';
import ProductCard from '../components/ProductCard';

const SearchPage = () => {
  const { products, searchQuery, setSearchQuery } = useApp();
  const [localQuery, setLocalQuery] = useState(searchQuery);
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

  const popularSearches = ['Sport autó', 'Vintage', 'Alkatrész', 'Bútor'];

  return (
    <div data-testid="search-page" className="animate-fade-in-up px-6 py-4">
      {/* Search Input */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
        <input
          ref={inputRef}
          type="text"
          data-testid="search-input"
          placeholder="Keresés termékek között..."
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          className="search-input w-full pl-12 pr-12 py-4 bg-white border border-zinc-200 rounded-2xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-gold transition-all"
        />
        {localQuery && (
          <button
            data-testid="clear-search"
            onClick={() => setLocalQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 bg-zinc-100 rounded-full flex items-center justify-center hover:bg-zinc-200 transition-colors"
          >
            <X className="w-4 h-4 text-zinc-500" />
          </button>
        )}
      </div>

      {/* Results or Suggestions */}
      {localQuery.trim() ? (
        <div>
          <p className="text-sm text-zinc-500 mb-4">
            {filteredProducts.length} találat
          </p>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 stagger-children">
              {filteredProducts.map((product, index) => (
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
                <Search className="w-8 h-8 text-zinc-400" />
              </div>
              <p className="text-zinc-500">Nincs találat erre: "{localQuery}"</p>
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-gold" />
            <span className="font-medium text-zinc-700">Népszerű keresések</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {popularSearches.map((term) => (
              <button
                key={term}
                data-testid={`popular-search-${term}`}
                onClick={() => setLocalQuery(term)}
                className="px-4 py-2 bg-white border border-zinc-200 rounded-full text-sm text-zinc-600 hover:border-gold hover:text-gold transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;