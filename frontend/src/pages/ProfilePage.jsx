import React from 'react';
import { User, Settings, ShoppingBag, Heart, CreditCard, HelpCircle, LogOut, ChevronRight, Globe } from 'lucide-react';
import { useApp } from '../App';

const ProfilePage = () => {
  const { favorites, cart } = useApp();

  const menuItems = [
    { icon: ShoppingBag, label: 'Rendeléseim', value: '3 aktív', color: 'text-gold' },
    { icon: Heart, label: 'Kedvencek', value: `${favorites.length} termék`, color: 'text-red-500' },
    { icon: CreditCard, label: 'Fizetési módok', value: 'Pi Wallet', color: 'text-purple-500' },
    { icon: Globe, label: 'Nyelv', value: 'Magyar', color: 'text-blue-500' },
    { icon: Settings, label: 'Beállítások', value: '', color: 'text-zinc-500' },
    { icon: HelpCircle, label: 'Segítség', value: '', color: 'text-green-500' },
  ];

  return (
    <div data-testid="profile-page" className="animate-fade-in-up px-6 py-4">
      {/* Profile Header */}
      <div className="text-center mb-8">
        <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold to-amber-400 p-1">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
            <User className="w-10 h-10 text-gold" />
          </div>
        </div>
        <h1 className="font-display text-2xl font-semibold text-zinc-900 mb-1">Vendég Felhasználó</h1>
        <p className="text-zinc-500">vendeg@piverse.hu</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-zinc-50">
          <div className="text-2xl font-bold text-gold mb-1">{cart.length}</div>
          <div className="text-xs text-zinc-500">Kosárban</div>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-zinc-50">
          <div className="text-2xl font-bold text-zinc-900 mb-1">12</div>
          <div className="text-xs text-zinc-500">Vásárlás</div>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-zinc-50">
          <div className="text-2xl font-bold text-zinc-900 mb-1">4.9</div>
          <div className="text-xs text-zinc-500">Értékelés</div>
        </div>
      </div>

      {/* Pi Balance */}
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl p-6 mb-8 text-white">
        <div className="flex items-center justify-between mb-4">
          <span className="text-zinc-400 text-sm">Pi Egyenleg</span>
          <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
            <span className="text-gold font-bold">π</span>
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold">2,450</span>
          <span className="text-gold text-xl">π</span>
        </div>
        <p className="text-zinc-400 text-sm mt-2">≈ 245,000 Ft</p>
      </div>

      {/* Menu Items */}
      <div className="bg-white rounded-2xl shadow-sm border border-zinc-50 overflow-hidden">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              data-testid={`menu-${item.label.toLowerCase().replace(/\s/g, '-')}`}
              className={`w-full flex items-center justify-between p-4 hover:bg-zinc-50 transition-colors ${
                index !== menuItems.length - 1 ? 'border-b border-zinc-100' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-medium text-zinc-900">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.value && <span className="text-sm text-zinc-500">{item.value}</span>}
                <ChevronRight className="w-5 h-5 text-zinc-400" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <button
        data-testid="logout-button"
        className="w-full mt-6 flex items-center justify-center gap-2 py-4 text-red-500 hover:bg-red-50 rounded-2xl transition-colors"
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Kijelentkezés</span>
      </button>
    </div>
  );
};

export default ProfilePage;