import React from "react";
import { Layers2, Pencil } from "lucide-react";

const CategoryList = ({ categories = [], onEditCategory = () => {} }) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md">
      <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">
        Category Sources
      </h2>

      {categories.length === 0 ? (
        <p className="text-gray-500 text-sm sm:text-base">
          No categories found.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex justify-between items-center gap-3 sm:gap-4 px-3 sm:px-4 py-2.5 sm:py-3 rounded-md border border-gray-200 bg-gray-50 shadow-sm 
                hover:bg-white hover:shadow-md transition-all duration-200 ease-in-out cursor-pointer"
            >
              {/* Icon + Info */}
              <div className="flex items-center gap-2">
                <div className="text-lg sm:text-xl">
                  {category.icon ? (
                    <span>{category.icon}</span>
                  ) : (
                    <Layers2 size={18} className="text-purple-600" />
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-gray-800 text-sm sm:text-base">
                    {category.name}
                  </span>
                  <span className="text-xs text-gray-500 capitalize">
                    {category.type}
                  </span>
                </div>
              </div>

              {/* Edit Button */}
              <button
                className="text-gray-500 hover:text-purple-600"
                onClick={() => onEditCategory(category)}
              >
                <Pencil size={16} className="sm:w-5 sm:h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryList;
