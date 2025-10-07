
import React from 'react';

interface CategoryNavProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryNav: React.FC<CategoryNavProps> = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-10 shadow-lg">
      <div className="container mx-auto">
        <ul className="flex justify-center items-center space-x-2 md:space-x-4 overflow-x-auto p-2">
          {categories.map((category) => (
            <li key={category} className="flex-shrink-0">
              <button
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 text-sm md:text-base font-semibold rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-sky-400 ${
                  selectedCategory === category
                    ? 'bg-sky-500 text-white'
                    : 'bg-transparent text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default CategoryNav;
