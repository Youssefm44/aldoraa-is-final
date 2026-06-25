import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { BookOpen, ChevronLeft, Layers, Library } from 'lucide-react';

export default function Sidebar() {
  const { categories, selectedCategoryId, setSelectedCategoryId, books } = useAppStore();

  const getBookCount = (catId: string | null) => {
    if (!catId) return books.length;
    return books.filter((book) => book.category_id === catId).length;
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-5" dir="rtl">
      
      {/* Sidebar Header Title */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-amber-500/10">
        <Library className="w-4.5 h-4.5 text-[#123D26]" />
        <h3 className="font-extrabold text-[#123D26] text-xs">أقسام وفهارس الكتب</h3>
      </div>

      {/* Category List */}
      <div className="flex flex-col gap-1.5 max-h-[500px] overflow-y-auto pr-1">
        
        {/* All Categories Option */}
        <button
          onClick={() => setSelectedCategoryId(null)}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-right text-xs font-bold transition-all duration-200 cursor-pointer ${
            selectedCategoryId === null
              ? 'bg-emerald-50/50 text-[#123D26] shadow-3xs border-r-4 border-[#123D26]'
              : 'text-gray-600 hover:bg-[#FAF8F5] hover:text-gray-950'
          }`}
        >
          <div className="flex items-center gap-2">
            <Layers className={`w-3.5 h-3.5 ${selectedCategoryId === null ? 'text-emerald-700' : 'text-gray-400'}`} />
            <span>جميع المؤلفات والكتب</span>
          </div>
          <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-md ${
            selectedCategoryId === null ? 'bg-emerald-100 text-emerald-850' : 'bg-gray-150 text-gray-500'
          }`}>
            {getBookCount(null)}
          </span>
        </button>

        {/* Dynamic Categories */}
        {categories.map((category) => {
          const isSelected = selectedCategoryId === category.id;
          const count = getBookCount(category.id);
          
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategoryId(category.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-right text-xs transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-emerald-50/50 text-[#123D26] font-bold shadow-3xs border-r-4 border-[#123D26]'
                  : 'text-gray-600 hover:bg-[#FAF8F5] hover:text-gray-950 font-medium'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <BookOpen className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-emerald-700' : 'text-gray-400'}`} />
                <span className="truncate">{category.name}</span>
              </div>
              <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-md shrink-0 ${
                isSelected ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-150 text-gray-500'
              }`}>
                {count}
              </span>
            </button>
          );
        })}

      </div>

      {/* Advisory Text / Quote Block */}
      <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-100/60 mt-4">
        <p className="text-[11px] text-gray-500 leading-relaxed text-right">
          "العلم ثلاثة أشياء: كتاب ينطق وهو القرآن، وسنّة تمضي وهي سنّة رسول الله، ولا أدري ما أقول." 
          <span className="block mt-1 font-semibold text-gray-600 text-left">— السلف الصالح</span>
        </p>
      </div>

    </div>
  );
}
