import React from 'react';
import { Store, Plus, Package, TrendingUp, DollarSign, Eye, Star, ChevronRight } from 'lucide-react';
import { useApp } from '../App';

const SellerPage = () => {
  const { products } = useApp();

  // Mock seller products (first 3)
  const myProducts = products.slice(0, 3);

  const stats = [
    { icon: Package, label: 'Termékek', value: '24', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: Eye, label: 'Megtekintés', value: '1.2k', color: 'text-purple-500', bg: 'bg-purple-50' },
    { icon: TrendingUp, label: 'Eladások', value: '156', color: 'text-green-500', bg: 'bg-green-50' },
    { icon: Star, label: 'Értékelés', value: '4.8', color: 'text-gold', bg: 'bg-amber-50' },
  ];

  return (
    <div data-testid="seller-page" className="animate-fade-in-up px-6 py-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-semibold text-zinc-900">Eladói Központ</h1>
        <button
          data-testid="add-product-button"
          className="btn-gold flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Új termék</span>
        </button>
      </div>

      {/* Store Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-zinc-50 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold to-amber-400 flex items-center justify-center">
            <Store className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-zinc-900">Saját Bolt</h2>
            <p className="text-zinc-500 text-sm">Aktív eladó 2024 óta</p>
          </div>
        </div>
        
        {/* Earnings */}
        <div className="bg-zinc-50 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-500 mb-1">Összes bevétel</p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-zinc-900">8,540</span>
                <span className="text-xl text-gold font-medium">π</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div 
              key={stat.label}
              className="bg-white rounded-2xl p-4 shadow-sm border border-zinc-50"
            >
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold text-zinc-900 mb-1">{stat.value}</div>
              <div className="text-sm text-zinc-500">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* My Products */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-medium text-zinc-900">Termékeim</h3>
          <button className="text-sm text-gold font-medium flex items-center gap-1">
            Mind <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="space-y-3">
          {myProducts.map((product) => (
            <div 
              key={product.id}
              data-testid={`seller-product-${product.id}`}
              className="bg-white rounded-xl p-3 shadow-sm border border-zinc-50 flex gap-3"
            >
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-zinc-100 flex-shrink-0">
                <img 
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-zinc-900 truncate">{product.title}</h4>
                <div className="flex items-center justify-between mt-1">
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-gold">{product.price}</span>
                    <span className="text-gold text-sm">π</span>
                  </div>
                  <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">Aktív</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-zinc-900 rounded-2xl p-6 text-white">
        <h3 className="font-medium mb-4">Gyors műveletek</h3>
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-zinc-800 hover:bg-zinc-700 rounded-xl p-4 text-left transition-colors">
            <Package className="w-6 h-6 text-gold mb-2" />
            <span className="text-sm">Készlet kezelés</span>
          </button>
          <button className="bg-zinc-800 hover:bg-zinc-700 rounded-xl p-4 text-left transition-colors">
            <TrendingUp className="w-6 h-6 text-gold mb-2" />
            <span className="text-sm">Statisztikák</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellerPage;