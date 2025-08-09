import React from "react";
import { Layers2, Pencil } from "lucide-react";

const CategoryList = ({ categories = [], onEditCategory = () => {} }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-lg font-semibold mb-4">Category Sources</h2>

      {categories.length === 0 ? (
        <p className="text-gray-500">No categories found.</p>
      ) : (
        <div className="flex flex-wrap gap-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex justify-between items-center gap-4 px-4 py-3 rounded-md border border-gray-200 bg-gray-50 shadow-sm 
                hover:bg-white hover:shadow-md transition-all duration-200 ease-in-out cursor-pointer 
                w-full sm:w-[48%] lg:w-[31%]"
            >
              <div className="flex items-center gap-2">
                <div className="text-xl">
                  {category.icon ? (
                    <span>{category.icon}</span>
                  ) : (
                    <Layers2 size={18} className="text-purple-600" />
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-gray-800">
                    {category.name}
                  </span>
                  <span className="text-xs text-gray-500 capitalize">
                    {category.type}
                  </span>
                </div>
              </div>
              <button
                className="text-gray-500 hover:text-purple-600"
                onClick={() => onEditCategory(category)}
              >
                <Pencil size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryList;
