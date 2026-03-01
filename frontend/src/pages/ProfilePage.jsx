import React from 'react';
import { User, Settings, ShoppingBag, Heart, CreditCard, HelpCircle, LogOut, ChevronRight, Globe, Shield, Bell, Wallet } from 'lucide-react';
import { useApp } from '../App';

const ProfilePage = () => {
  const { favorites, cart } = useApp();

  const menuItems = [
    { icon: ShoppingBag, label: 'Rendeléseim', value: '3 aktív', gradient: 'from-violet-500 to-purple-500' },
    { icon: Heart, label: 'Kedvencek', value: `${favorites.length} termék`, gradient: 'from-pink-500 to-rose-500' },
    { icon: Wallet, label: 'Pi Wallet', value: 'Kapcsolva', gradient: 'from-amber-500 to-orange-500' },
    { icon: Bell, label: 'Értesítések', value: '2 új', gradient: 'from-cyan-500 to-blue-500' },
    { icon: Shield, label: 'Biztonság', value: '', gradient: 'from-green-500 to-emerald-500' },
    { icon: Globe, label: 'Nyelv', value: 'Magyar', gradient: 'from-indigo-500 to-violet-500' },
    { icon: Settings, label: 'Beállítások', value: '', gradient: 'from-slate-500 to-zinc-500' },
    { icon: HelpCircle, label: 'Segítség', value: '', gradient: 'from-teal-500 to-cyan-500' },
  ];

  return (
    <div data-testid="profile-page" className="px-5 py-6">
      {/* Profile Header */}
      <div className="text-center mb-8 animate-slide-up">
        <div className="relative inline-block mb-4">
          <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-br from-violet-500 via-pink-500 to-orange-500 shadow-xl shadow-violet-500/30">
            <div className="w-full h-full rounded-full bg-[#12121a] flex items-center justify-center">
              <User className="w-14 h-14 text-white/50" />
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center border-4 border-[#0a0a0f]">
            <span className="text-xs">✓</span>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-white mb-1">Vendég Felhasználó</h1>
        <p className="text-white/50">vendeg@piverse.hu</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          { label: 'Kosárban', value: cart.length, gradient: 'from-violet-500 to-purple-500' },
          { label: 'Vásárlás', value: '12', gradient: 'from-pink-500 to-rose-500' },
          { label: 'Értékelés', value: '4.9', gradient: 'from-amber-500 to-orange-500' }
        ].map((stat, index) => (
          <div 
            key={stat.label}
            className="stat-card glass rounded-2xl p-4 text-center border border-white/5 opacity-0 animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className={`text-2xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-1`}>
              {stat.value}
            </div>
            <div className="text-xs text-white/40">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Pi Balance Card */}
      <div className="glass rounded-3xl p-6 mb-8 border border-white/10 relative overflow-hidden opacity-0 animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/20 blur-3xl" />
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <span className="text-white/50 text-sm font-medium">Pi Egyenleg</span>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <span className="text-lg font-bold text-white">π</span>
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-5xl font-bold text-white">2,450</span>
            <span className="text-2xl pi-symbol">π</span>
          </div>
          <p className="text-white/40 text-sm">≈ 245,000 Ft értékben</p>
        </div>
      </div>

      {/* Menu Items */}
      <div className="glass rounded-3xl overflow-hidden border border-white/5">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              data-testid={`menu-${item.label.toLowerCase().replace(/\s/g, '-')}`}
              className={`w-full flex items-center justify-between p-4 hover:bg-white/5 transition-all opacity-0 animate-slide-up ${
                index !== menuItems.length - 1 ? 'border-b border-white/5' : ''
              }`}
              style={{ animationDelay: `${0.4 + index * 0.05}s` }}
            >
              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="font-medium text-white">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.value && <span className="text-sm text-white/40">{item.value}</span>}
                <ChevronRight className="w-5 h-5 text-white/30" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <button
        data-testid="logout-button"
        className="w-full mt-6 flex items-center justify-center gap-2 py-4 glass rounded-2xl text-red-400 hover:bg-red-500/10 transition-all"
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Kijelentkezés</span>
      </button>
    </div>
  );
};

export default ProfilePage;