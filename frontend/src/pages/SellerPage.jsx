import React from 'react';
import { Store, Plus, Package, TrendingUp, DollarSign, Eye, Star, ChevronRight, Zap, BarChart3 } from 'lucide-react';
import { useApp } from '../App';

const SellerPage = () => {
  const { products } = useApp();
  const myProducts = products.slice(0, 3);

  const stats = [
    { icon: Package, label: 'Termékek', value: '24', gradient: 'from-orange-500 to-orange-600' },
    { icon: Eye, label: 'Megtekintés', value: '1.2k', gradient: 'from-blue-500 to-cyan-500' },
    { icon: TrendingUp, label: 'Eladások', value: '156', gradient: 'from-green-500 to-emerald-500' },
    { icon: Star, label: 'Értékelés', value: '4.8', gradient: 'from-amber-500 to-yellow-500' },
  ];

  return (
    <div data-testid="seller-page" className="px-5 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 animate-slide-up">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">Eladói Központ</h1>
          <p className="text-[var(--text-muted)] text-sm">Kezeld a termékedet</p>
        </div>
        <button
          data-testid="add-product-button"
          className="btn-gradient flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold"
        >
          <Plus className="w-4 h-4" />
          <span>Új termék</span>
        </button>
      </div>

      {/* Store Card */}
      <div className="glass-light border border-[var(--border-color)] rounded-3xl p-6 mb-6 relative overflow-hidden opacity-0 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-orange-500/20 to-orange-600/20 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-xl shadow-orange-500/30">
              <Store className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Saját Bolt</h2>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <p className="text-[var(--text-muted)] text-sm">Aktív eladó 2024 óta</p>
              </div>
            </div>
          </div>
          
          {/* Earnings */}
          <div className="bg-[var(--bg-elevated)] rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[var(--text-muted)] mb-2">Összes bevétel</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-[var(--text-primary)]">8,540</span>
                  <span className="text-2xl pi-symbol">π</span>
                </div>
                <p className="text-green-500 text-sm mt-1 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +12% ez a hónap
                </p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30">
                <DollarSign className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div 
              key={stat.label}
              className="stat-card rounded-2xl p-5 opacity-0 animate-slide-up"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-[var(--text-primary)] mb-1">{stat.value}</div>
              <div className="text-sm text-[var(--text-muted)]">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* My Products */}
      <div className="mb-6 opacity-0 animate-slide-up" style={{ animationDelay: '0.6s' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[var(--text-primary)]">Termékeim</h3>
          <button className="text-sm text-[var(--accent-orange)] font-medium flex items-center gap-1 hover:opacity-80 transition-opacity">
            Mind <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="space-y-3">
          {myProducts.map((product, index) => (
            <div 
              key={product.id}
              data-testid={`seller-product-${product.id}`}
              className="glass-light border border-[var(--border-color)] rounded-2xl p-4 flex gap-4 hover:border-[var(--accent-orange)] transition-all"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-[var(--bg-elevated)] flex-shrink-0">
                <img 
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-[var(--text-primary)] truncate">{product.title}</h4>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-[var(--text-primary)]">{product.price}</span>
                    <span className="pi-symbol text-sm">π</span>
                  </div>
                  <span className="text-xs font-semibold text-green-500 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
                    Aktív
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-light border border-[var(--border-color)] rounded-3xl p-6 opacity-0 animate-slide-up" style={{ animationDelay: '0.7s' }}>
        <div className="flex items-center gap-2 mb-5">
          <Zap className="w-5 h-5 text-[var(--accent-orange)]" />
          <h3 className="font-bold text-[var(--text-primary)]">Gyors műveletek</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-[var(--bg-elevated)] hover:bg-[var(--accent-orange)] hover:text-white rounded-2xl p-5 text-left transition-all group">
            <Package className="w-7 h-7 text-[var(--accent-orange)] group-hover:text-white mb-3 transition-colors" />
            <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-white">Készlet kezelés</span>
          </button>
          <button className="bg-[var(--bg-elevated)] hover:bg-[var(--accent-orange)] hover:text-white rounded-2xl p-5 text-left transition-all group">
            <BarChart3 className="w-7 h-7 text-[var(--accent-orange)] group-hover:text-white mb-3 transition-colors" />
            <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-white">Statisztikák</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellerPage;