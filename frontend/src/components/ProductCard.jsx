import React, { useState } from 'react';
import { Heart, Plus, User, Star, Zap, Edit3, Eye } from 'lucide-react';
import { useApp } from '../App';

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart, toggleFavorite, favorites, userMode, setCurrentPage } = useApp();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const isFavorite = favorites.includes(product.id);
  const isSellerMode = userMode === 'seller';

  const handleAddToCart = (e) => {
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 600);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    // Navigate to seller page for editing
    setCurrentPage('seller');
  };

  // Mock stats for seller mode
  const viewCount = Math.floor(Math.random() * 500) + 50;

  return (
    <div 
      data-testid={`product-card-${product.id}`}
      className="product-card rounded-2xl overflow-hidden opacity-0 animate-slide-up"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Image Container - Ultra Compact */}
      <div className="relative aspect-[21/9] overflow-hidden bg-[var(--bg-elevated)]">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-[var(--accent-orange)] border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        <img
          src={product.image}
          alt={product.title}
          className={`product-image w-full h-full object-cover transition-all duration-700 ${
            imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Favorite Button - More transparent (only in buyer mode) */}
        {!isSellerMode && (
          <button
            data-testid={`favorite-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(product.id);
            }}
            className={`heart-btn absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
              isFavorite 
                ? 'bg-white/30 backdrop-blur-md' 
                : 'bg-black/20 backdrop-blur-md hover:bg-black/30'
            }`}
          >
            <Heart 
              className={`w-4 h-4 transition-all ${
                isFavorite ? 'text-red-500 scale-110' : 'text-white/90'
              }`}
              fill={isFavorite ? 'currentColor' : 'none'}
            />
          </button>
        )}

        {/* View count badge (seller mode) */}
        {isSellerMode && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-black/30 backdrop-blur-md rounded-full">
            <Eye className="w-3 h-3 text-white/80" />
            <span className="text-[10px] font-medium text-white/80">{viewCount}</span>
          </div>
        )}

        {/* Featured Badge */}
        {product.featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full shadow-lg shadow-orange-500/40">
            <Zap className="w-3 h-3 text-white" fill="white" />
            <span className="text-[10px] font-bold text-white">HOT</span>
          </div>
        )}

        {/* Price on image - More transparent */}
        <div className="absolute bottom-3 left-3">
          <div className="flex items-baseline gap-1 px-2.5 py-1 bg-black/25 backdrop-blur-md rounded-lg">
            <span className="text-xl font-bold text-white">{product.price}</span>
            <span className="text-sm pi-symbol text-orange-300">π</span>
          </div>
        </div>
      </div>

      {/* Content - Compact */}
      <div className="p-4">
        {/* Title & Description */}
        <div className="mb-3">
          <h3 className="text-base font-bold text-[var(--text-primary)] line-clamp-1 mb-0.5">
            {product.title}
          </h3>
          <p className="text-xs text-[var(--text-muted)] line-clamp-1">
            {product.description}
          </p>
        </div>

        {/* Seller & Action Button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="avatar-ring">
              <div className="w-7 h-7 rounded-full overflow-hidden bg-[var(--bg-elevated)]">
                {product.seller.avatar ? (
                  <img 
                    src={product.seller.avatar} 
                    alt={product.seller.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="w-3 h-3 text-[var(--text-muted)]" />
                  </div>
                )}
              </div>
            </div>
            <div>
              <span className="text-xs font-medium text-[var(--text-secondary)] block max-w-[80px] truncate">
                {product.seller.name}
              </span>
              <div className="flex items-center gap-0.5">
                <Star className="w-2.5 h-2.5 text-orange-400" fill="currentColor" />
                <span className="text-[10px] text-[var(--text-muted)]">4.9</span>
              </div>
            </div>
          </div>

          {/* Different button based on mode */}
          {isSellerMode ? (
            <button
              data-testid={`edit-product-${product.id}`}
              onClick={handleEdit}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Szerkesztés</span>
            </button>
          ) : (
            <button
              data-testid={`add-to-cart-${product.id}`}
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`btn-gradient flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                isAdding ? 'scale-95 opacity-80' : ''
              }`}
            >
              <Plus className={`w-3.5 h-3.5 transition-transform ${isAdding ? 'rotate-180' : ''}`} />
              <span>{isAdding ? 'Hozzáadva!' : 'Kosárba'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;