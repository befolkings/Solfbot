import React from 'react';
import { Sparkles, LayoutGrid, Car, Wrench, Package } from 'lucide-react';
import { useApp } from '../App';

const iconMap = {
  Sparkles,
  LayoutGrid,
  Car,
  Wrench,
  Package
};

const CategoryTabs = () => {
  const { categories, activeCategory, setActiveCategory } = useApp();

  return (
    <div 
      data-testid="category-tabs"
      className="px-6 py-4 overflow-x-auto no-scrollbar"
    >
      <div className="flex gap-2 min-w-max">
        {categories.map((cat) => {
          const Icon = iconMap[cat.icon];
          const isActive = activeCategory === cat.id;
          
          return (
            <button
              key={cat.id}
              data-testid={`category-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`category-pill flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                isActive 
                  ? 'active bg-zinc-900 text-white shadow-lg' 
                  : 'bg-white text-zinc-600 border border-zinc-100'
              }`}
            >
              {Icon && <Icon className="w-4 h-4" />}
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryTabs;