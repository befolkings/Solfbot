import React from 'react';
import { ShoppingCart, Minus, Plus, Trash2, ArrowRight, Package, Sparkles } from 'lucide-react';
import { useApp } from '../App';

const CartPage = () => {
  const { cart, cartTotal, updateCartQuantity, removeFromCart, setCurrentPage } = useApp();

  return (
    <div data-testid="cart-page" className="px-5 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Kosár</h1>
          <p className="text-white/50 text-sm">
            {cart.length > 0 ? `${cart.length} termék a kosárban` : 'Üres a kosarad'}
          </p>
        </div>
        {cart.length > 0 && (
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
        )}
      </div>

      {cart.length > 0 ? (
        <div className="animate-slide-up">
          {/* Cart Items */}
          <div className="space-y-4 mb-6">
            {cart.map((item, index) => (
              <div 
                key={item.id}
                data-testid={`cart-item-${item.id}`}
                className="glass rounded-2xl p-4 flex gap-4 opacity-0 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-white/5 flex-shrink-0 relative">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white truncate mb-1">{item.title}</h3>
                  <p className="text-sm text-white/40 truncate mb-3">{item.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="price-tag flex items-baseline gap-1">
                      <span className="text-xl font-bold text-white">{item.price}</span>
                      <span className="pi-symbol">π</span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-1">
                      <button
                        data-testid={`decrease-qty-${item.id}`}
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="qty-btn w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/70"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center font-bold text-white">{item.quantity}</span>
                      <button
                        data-testid={`increase-qty-${item.id}`}
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="qty-btn w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/70"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        data-testid={`remove-item-${item.id}`}
                        onClick={() => removeFromCart(item.id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-500/20 transition-colors ml-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="glass rounded-3xl p-6 border border-white/10">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-violet-400" />
              <span className="font-semibold text-white">Összesítés</span>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-white/50">Részösszeg</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-white">{cartTotal}</span>
                  <span className="pi-symbol">π</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/50">Szállítás</span>
                <span className="text-sm font-semibold text-green-400">Ingyenes</span>
              </div>
              <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">Összesen</span>
                <div className="price-tag flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">{cartTotal}</span>
                  <span className="text-xl pi-symbol">π</span>
                </div>
              </div>
            </div>
            
            <button
              data-testid="checkout-button"
              className="btn-gradient w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-3 text-lg"
            >
              <span>Fizetés</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 animate-slide-up">
          <div className="w-32 h-32 glass rounded-full flex items-center justify-center mx-auto mb-8 animate-float">
            <Package className="w-16 h-16 text-white/20" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">A kosarad üres</h2>
          <p className="text-white/50 mb-8 max-w-xs mx-auto">Fedezd fel a termékeinket és találd meg a tökéletes ajánlatot!</p>
          <button
            onClick={() => setCurrentPage('home')}
            className="btn-gradient px-8 py-4 rounded-2xl font-bold text-white"
          >
            Vásárlás megkezdése
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;