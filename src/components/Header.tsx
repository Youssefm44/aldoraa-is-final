import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Search, ShoppingCart, Lock, LogOut, BookOpen, Sparkles } from 'lucide-react';

interface HeaderProps {
  onAdminToggle: () => void;
  onCartToggle: () => void;
  cartCount: number;
}

export default function Header({ onAdminToggle, onCartToggle, cartCount }: HeaderProps) {
  const { searchQuery, setSearchQuery, selectedCategoryId, setSelectedCategoryId, isAdminLoggedIn, setAdminLoggedIn } = useAppStore();
  const [showSearchMobile, setShowSearchMobile] = useState(false);

  const handleLogoClick = () => {
    setSelectedCategoryId(null);
    setSearchQuery('');
  };

  const handleLogout = () => {
    setAdminLoggedIn(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm transition-all" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo & Brand Name */}
          <div className="flex items-center space-x-2.5 space-x-reverse cursor-pointer group" onClick={handleLogoClick}>
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#123D26] transition-transform group-hover:scale-105 shadow-3xs border border-[#123D26]/15">
              <BookOpen className="w-5.5 h-5.5 text-[#123D26]" />
            </div>
            <div className="flex flex-col text-right">
              <span className="text-[10px] font-bold text-[#123D26] tracking-wide leading-none mb-0.5">الوكيل المعتمد بمصر لمؤلفات الشيخ العثيمين</span>
              <span className="text-sm font-extrabold text-[#123D26] tracking-tight leading-tight">
                شركة الدرة الدولية للنشر والتوزيع
              </span>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
              <Search className="h-4.5 w-4.5" />
            </div>
            <input
              type="text"
              placeholder="ابحث عن كتاب، فقه، تفسير، عقيدة..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2 bg-[#FCFAF5] border border-amber-500/10 rounded-xl text-xs placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#123D26]/10 focus:border-[#123D26] transition-all text-right"
              dir="rtl"
            />
          </div>

          {/* Actions & Links */}
          <div className="flex items-center gap-3">
            {/* Search Icon for Mobile */}
            <button
              onClick={() => setShowSearchMobile(!showSearchMobile)}
              className="p-2 sm:p-2.5 text-gray-500 hover:text-emerald-800 rounded-xl hover:bg-[#FCFAF5] transition-colors md:hidden"
              title="بحث"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart Button */}
            <button
              onClick={onCartToggle}
              className="relative p-2 sm:p-2.5 text-gray-600 hover:text-emerald-850 rounded-xl hover:bg-[#FCFAF5] transition-colors flex items-center gap-2"
              title="سلة الطلبات"
            >
              <ShoppingCart className="w-5 h-5 text-gray-600 hover:text-emerald-800" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -left-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white shadow-xs animate-pulse">
                  {cartCount}
                </span>
              )}
              <span className="hidden sm:inline text-xs font-semibold text-gray-700">سلة المشتريات</span>
            </button>

            {/* Separator */}
            <span className="h-6 w-px bg-gray-200 hidden sm:inline" />

            {/* Admin Toggle / Portal Control */}
            {isAdminLoggedIn ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={onAdminToggle}
                  className="px-3 py-1.5 bg-emerald-50 text-[#123D26] hover:bg-emerald-100 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors border border-emerald-250/30"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  لوحة التحكم
                </button>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-emerald-800 rounded-xl hover:bg-[#FCFAF5] transition-colors"
                  title="تسجيل الخروج"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onAdminToggle}
                className="px-3.5 py-2 hover:bg-[#FCFAF5] text-gray-600 hover:text-[#123D26] text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors border border-[#123D26]/10"
              >
                <Lock className="w-3.5 h-3.5 text-[#123D26]" />
                <span>دخول الإدارة</span>
              </button>
            )}
          </div>

        </div>

        {/* Mobile Search input panel */}
        {showSearchMobile && (
          <div className="md:hidden pb-4 px-1" dir="rtl">
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                <Search className="h-5 w-5" />
              </div>
              <input
                type="text"
                placeholder="ابحث عن اسم كتاب أو تصنيف..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10 pl-4 py-2 bg-[#FCFAF5] border border-[#123D26]/10 rounded-xl text-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#123D26]/10 focus:border-[#123D26] transition-all text-right"
              />
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
