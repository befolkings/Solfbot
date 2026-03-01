import React, { useState } from 'react';
import { Heart, Plus, User } from 'lucide-react';
import { useApp } from '../App';

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart, toggleFavorite, favorites } = useApp();
  const [imageLoaded, setImageLoaded] = useState(false);
  const isFavorite = favorites.includes(product.id);

  return (
    <div 
      data-testid={`product-card-${product.id}`}
      className="product-card bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-zinc-50"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        <img
          src={product.image}
          alt={product.title}
          className={`product-image w-full h-full object-cover transition-opacity duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Favorite Button */}
        <button
          data-testid={`favorite-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          className="heart-btn absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
        >
          <Heart 
            className={`w-5 h-5 transition-colors ${
              isFavorite ? 'heart-filled' : 'text-zinc-400'
            }`}
            fill={isFavorite ? 'currentColor' : 'none'}
          />
        </button>

        {/* Featured Badge */}
        {product.featured && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-gold/90 backdrop-blur-sm rounded-full">
            <span className="text-xs font-semibold text-white">Kiemelt</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title & Price */}
        <div className="mb-4">
          <h3 className="font-display text-lg font-medium text-zinc-900 mb-1 line-clamp-1">
            {product.title}
          </h3>
          <p className="text-sm text-zinc-500 line-clamp-1">
            {product.description}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-2xl font-bold text-gold">{product.price}</span>
          <span className="text-lg text-gold font-medium">π</span>
        </div>

        {/* Seller & Add to Cart */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-zinc-100 ring-2 ring-white">
              {product.seller.avatar ? (
                <img 
                  src={product.seller.avatar} 
                  alt={product.seller.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="w-4 h-4 text-zinc-400" />
                </div>
              )}
            </div>
            <span className="text-sm font-medium text-zinc-600 max-w-[100px] truncate">
              {product.seller.name}
            </span>
          </div>

          <button
            data-testid={`add-to-cart-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="btn-gold flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold"
          >
            <Plus className="w-4 h-4" />
            <span>Kosárba</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;