import React from 'react';
import { ShoppingCart, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useApp } from '../App';

const CartPage = () => {
  const { cart, cartTotal, updateCartQuantity, removeFromCart } = useApp();

  return (
    <div data-testid="cart-page" className="animate-fade-in-up px-6 py-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-semibold text-zinc-900">Kosár</h1>
        {cart.length > 0 && (
          <span className="text-sm text-zinc-500">{cart.length} termék</span>
        )}
      </div>

      {cart.length > 0 ? (
        <>
          {/* Cart Items */}
          <div className="space-y-4 mb-6">
            {cart.map((item) => (
              <div 
                key={item.id}
                data-testid={`cart-item-${item.id}`}
                className="bg-white rounded-2xl p-4 shadow-sm border border-zinc-50 flex gap-4"
              >
                {/* Image */}
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-zinc-100 flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-zinc-900 truncate">{item.title}</h3>
                  <p className="text-sm text-zinc-500 truncate mb-2">{item.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-bold text-gold">{item.price}</span>
                      <span className="text-gold">π</span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        data-testid={`decrease-qty-${item.id}`}
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="qty-btn w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        data-testid={`increase-qty-${item.id}`}
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="qty-btn w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        data-testid={`remove-item-${item.id}`}
                        onClick={() => removeFromCart(item.id)}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-red-500 hover:bg-red-50 transition-colors ml-2"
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
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-zinc-50">
            <div className="flex items-center justify-between mb-4">
              <span className="text-zinc-600">Részösszeg</span>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold text-zinc-900">{cartTotal}</span>
                <span className="text-gold font-medium">π</span>
              </div>
            </div>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-100">
              <span className="text-zinc-600">Szállítás</span>
              <span className="text-sm text-green-600 font-medium">Ingyenes</span>
            </div>
            <div className="flex items-center justify-between mb-6">
              <span className="font-semibold text-zinc-900">Összesen</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gold">{cartTotal}</span>
                <span className="text-lg text-gold font-medium">π</span>
              </div>
            </div>
            <button
              data-testid="checkout-button"
              className="btn-gold w-full py-4 rounded-full font-semibold flex items-center justify-center gap-2"
            >
              <span>Fizetés</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-zinc-400" />
          </div>
          <h2 className="font-display text-xl font-medium text-zinc-900 mb-2">A kosarad üres</h2>
          <p className="text-zinc-500 mb-6">Fedezd fel a termékeinket és kezdj vásárolni!</p>
        </div>
      )}
    </div>
  );
};

export default CartPage;