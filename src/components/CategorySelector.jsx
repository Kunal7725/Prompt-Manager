import React from 'react';
import { ChevronDown } from 'lucide-react';
import { categories } from '../data/categories';

const CategorySelector = ({ value, onChange, className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 pr-10 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900 dark:text-white appearance-none cursor-pointer"
      >
        <option value="">Select Category</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
      <ChevronDown 
        size={20} 
        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" 
      />
    </div>
  );
};

export default CategorySelector;