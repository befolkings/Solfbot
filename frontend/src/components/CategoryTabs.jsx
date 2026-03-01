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
      className="px-5 py-2 overflow-x-auto no-scrollbar"
    >
      <div className="flex gap-2 min-w-max">
        {categories.map((cat, index) => {
          const Icon = iconMap[cat.icon];
          const isActive = activeCategory === cat.id;
          
          return (
            <button
              key={cat.id}
              data-testid={`category-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
                isActive 
                  ? 'pill-active' 
                  : 'pill-inactive hover:scale-105'
              }`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {Icon && <Icon className="w-3.5 h-3.5" />}
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryTabs;