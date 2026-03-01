import React from 'react';
import { User, Settings, ShoppingBag, Heart, CreditCard, HelpCircle, LogOut, ChevronRight, Globe, Shield, Bell, Wallet, Sun, Moon } from 'lucide-react';
import { useApp } from '../App';

const ProfilePage = () => {
  const { favorites, cart, theme, toggleTheme } = useApp();

  const menuItems = [
    { icon: ShoppingBag, label: 'Rendeléseim', value: '3 aktív', gradient: 'from-orange-500 to-orange-600' },
    { icon: Heart, label: 'Kedvencek', value: `${favorites.length} termék`, gradient: 'from-red-500 to-rose-500' },
    { icon: Wallet, label: 'Pi Wallet', value: 'Kapcsolva', gradient: 'from-amber-500 to-orange-500' },
    { icon: Bell, label: 'Értesítések', value: '2 új', gradient: 'from-blue-500 to-cyan-500' },
    { icon: Shield, label: 'Biztonság', value: '', gradient: 'from-green-500 to-emerald-500' },
    { icon: Globe, label: 'Nyelv', value: 'Magyar', gradient: 'from-purple-500 to-indigo-500' },
    { icon: Settings, label: 'Beállítások', value: '', gradient: 'from-slate-500 to-zinc-500' },
    { icon: HelpCircle, label: 'Segítség', value: '', gradient: 'from-teal-500 to-cyan-500' },
  ];

  return (
    <div data-testid="profile-page" className="px-5 py-6">
      {/* Profile Header */}
      <div className="text-center mb-8 animate-slide-up">
        <div className="relative inline-block mb-4">
          <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-br from-orange-500 to-orange-600 shadow-xl shadow-orange-500/30">
            <div className="w-full h-full rounded-full bg-[var(--bg-card)] flex items-center justify-center">
              <User className="w-14 h-14 text-[var(--text-muted)]" />
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center border-4 border-[var(--bg-primary)]">
            <span className="text-xs text-white">✓</span>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">Vendég Felhasználó</h1>
        <p className="text-[var(--text-muted)]">vendeg@piverse.hu</p>
      </div>

      {/* Theme Toggle Card */}
      <div 
        className="glass-light border border-[var(--border-color)] rounded-2xl p-4 mb-6 flex items-center justify-between cursor-pointer hover:border-[var(--accent-orange)] transition-all"
        onClick={toggleTheme}
        data-testid="theme-toggle-card"
      >
        <div className="flex items-center gap-4">
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${theme === 'dark' ? 'from-indigo-500 to-purple-500' : 'from-orange-400 to-yellow-400'} flex items-center justify-center shadow-lg`}>
            {theme === 'dark' ? <Moon className="w-5 h-5 text-white" /> : <Sun className="w-5 h-5 text-white" />}
          </div>
          <div>
            <span className="font-medium text-[var(--text-primary)] block">Téma</span>
            <span className="text-sm text-[var(--text-muted)]">{theme === 'dark' ? 'Sötét mód' : 'Világos mód'}</span>
          </div>
        </div>
        <div className={`w-14 h-8 rounded-full p-1 transition-colors ${theme === 'dark' ? 'bg-orange-500' : 'bg-[var(--bg-elevated)]'}`}>
          <div className={`w-6 h-6 rounded-full bg-white shadow-md transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-0'}`} />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Kosárban', value: cart.length },
          { label: 'Vásárlás', value: '12' },
          { label: 'Értékelés', value: '4.9' }
        ].map((stat, index) => (
          <div 
            key={stat.label}
            className="stat-card rounded-2xl p-4 text-center opacity-0 animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="text-2xl font-bold text-[var(--accent-orange)] mb-1">
              {stat.value}
            </div>
            <div className="text-xs text-[var(--text-muted)]">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Pi Balance Card */}
      <div className="glass-light border border-[var(--border-color)] rounded-3xl p-6 mb-6 relative overflow-hidden opacity-0 animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br from-orange-500/20 to-orange-600/20 blur-3xl" />
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <span className="text-[var(--text-muted)] text-sm font-medium">Pi Egyenleg</span>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <span className="text-lg font-bold text-white">π</span>
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-5xl font-bold text-[var(--text-primary)]">2,450</span>
            <span className="text-2xl pi-symbol">π</span>
          </div>
          <p className="text-[var(--text-muted)] text-sm">≈ 245,000 Ft értékben</p>
        </div>
      </div>

      {/* Menu Items */}
      <div className="glass-light border border-[var(--border-color)] rounded-3xl overflow-hidden">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              data-testid={`menu-${item.label.toLowerCase().replace(/\s/g, '-')}`}
              className={`w-full flex items-center justify-between p-4 hover:bg-[var(--bg-elevated)] transition-all opacity-0 animate-slide-up ${
                index !== menuItems.length - 1 ? 'border-b border-[var(--border-color)]' : ''
              }`}
              style={{ animationDelay: `${0.4 + index * 0.05}s` }}
            >
              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="font-medium text-[var(--text-primary)]">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.value && <span className="text-sm text-[var(--text-muted)]">{item.value}</span>}
                <ChevronRight className="w-5 h-5 text-[var(--text-muted)]" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <button
        data-testid="logout-button"
        className="w-full mt-6 flex items-center justify-center gap-2 py-4 glass-light border border-[var(--border-color)] rounded-2xl text-red-500 hover:bg-red-500/10 transition-all"
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Kijelentkezés</span>
      </button>
    </div>
  );
};

export default ProfilePage;