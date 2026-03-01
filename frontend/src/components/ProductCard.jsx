import React, { useState } from 'react';
import { Heart, Plus, User, Star, Zap } from 'lucide-react';
import { useApp } from '../App';

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart, toggleFavorite, favorites } = useApp();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const isFavorite = favorites.includes(product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 600);
  };

  return (
    <div 
      data-testid={`product-card-${product.id}`}
      className="product-card glass rounded-3xl overflow-hidden opacity-0 animate-slide-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-white/5 to-transparent">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Favorite Button */}
        <button
          data-testid={`favorite-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          className={`heart-btn absolute top-4 right-4 w-11 h-11 glass rounded-full flex items-center justify-center ${isFavorite ? 'active' : ''}`}
        >
          <Heart 
            className={`w-5 h-5 transition-all ${
              isFavorite ? 'text-red-500 scale-110' : 'text-white/70'
            }`}
            fill={isFavorite ? 'currentColor' : 'none'}
          />
        </button>

        {/* Featured Badge */}
        {product.featured && (
          <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full shadow-lg shadow-violet-500/50">
            <Zap className="w-3.5 h-3.5 text-white" fill="white" />
            <span className="text-xs font-bold text-white">HOT</span>
          </div>
        )}

        {/* Price on image */}
        <div className="absolute bottom-4 left-4">
          <div className="price-tag flex items-baseline gap-1 px-3 py-1.5 glass rounded-xl">
            <span className="text-2xl font-bold text-white">{product.price}</span>
            <span className="text-lg pi-symbol">π</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title & Description */}
        <div className="mb-4">
          <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">
            {product.title}
          </h3>
          <p className="text-sm text-white/50 line-clamp-1">
            {product.description}
          </p>
        </div>

        {/* Seller & Add to Cart */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="avatar-ring">
              <div className="w-9 h-9 rounded-full overflow-hidden bg-white/10">
                {product.seller.avatar ? (
                  <img 
                    src={product.seller.avatar} 
                    alt={product.seller.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white/40" />
                  </div>
                )}
              </div>
            </div>
            <div>
              <span className="text-sm font-medium text-white/80 block max-w-[100px] truncate">
                {product.seller.name}
              </span>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-400" fill="currentColor" />
                <span className="text-xs text-white/40">4.9</span>
              </div>
            </div>
          </div>

          <button
            data-testid={`add-to-cart-${product.id}`}
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`btn-gradient flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white transition-all ${
              isAdding ? 'scale-95 opacity-80' : ''
            }`}
          >
            <Plus className={`w-4 h-4 transition-transform ${isAdding ? 'rotate-180' : ''}`} />
            <span>{isAdding ? 'Hozzáadva!' : 'Kosárba'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;