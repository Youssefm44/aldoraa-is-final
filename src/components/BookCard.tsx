import React from 'react';
import { Book } from '../types';
import BookCover from './BookCover';
import { ShoppingCart, Heart, Share2, Sparkles } from 'lucide-react';

interface BookCardProps {
  key?: string;
  book: Book;
  onAddToCart: (book: Book) => void;
  isInCart: boolean;
}

export default function BookCard({ book, onAddToCart, isInCart }: BookCardProps) {
  return (
    <div
      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col group h-full"
      id={`book-card-${book.id}`}
      dir="rtl"
    >
      {/* Visual Cover Top part with subtle shadow */}
      <div className="p-4 bg-white flex-shrink-0 relative overflow-hidden">
        <BookCover title={book.title} volumes={book.volumes} coverColor={book.coverColor} imageUrl={book.imageUrl} />
        {/* Absolute Ribbon */}
        {book.price >= 1000 && (
          <div className="absolute top-6 right-2 bg-[#123D26] text-white font-bold text-[9px] px-2.5 py-1 rounded-l-md shadow-3xs flex items-center gap-1 z-10 border border-emerald-990/10">
            <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300 shrink-0" />
            <span>مجلدات كاملة</span>
          </div>
        )}
      </div>

      {/* Book details section */}
      <div className="p-4 flex-1 flex flex-col justify-between bg-[#FCFAF5] border-t border-amber-500/10">
        
        <div className="space-y-2">
          {/* Publisher Identifier Title - Red but written in small, elegant corporate format */}
          <div className="text-[9px] sm:text-[10px] font-bold tracking-wider font-sans text-red-600 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600/75 shrink-0" />
            دار النشر: الدرة الدولية
          </div>

          {/* Book Title */}
          <h4 className="text-xs sm:text-sm font-extrabold text-gray-900 group-hover:text-emerald-800 transition-colors leading-snug">
            {book.title}
          </h4>

          {/* Book Brief Description */}
          <p className="text-[11px] text-gray-500 line-clamp-3 leading-relaxed">
            {book.description || 'كتاب قيم لفضيلة الشيخ محمد بن صالح العثيمين، طبع تحت إشراف مؤسسة الشيخ الخيرية الرسمية.'}
          </p>
        </div>

        {/* Pricing and Action Bottom Strip */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
          
          {/* Price Tag - Sophisticated Scholarly Emerald-Green */}
          <div className="flex flex-col">
            <span className="text-[9px] text-gray-400 font-medium leading-none mb-0.5">السعر الرسمي</span>
            <div className="flex items-baseline gap-1">
              <span className="text-base font-extrabold text-[#123D26] font-mono tracking-tight">{book.price}</span>
              <span className="text-[9px] text-gray-650 font-bold">ج.م</span>
            </div>
          </div>

          {/* Add to Order Button - Classic Deep Scholarly Green */}
          <button
            onClick={() => onAddToCart(book)}
            className={`px-3 py-2 sm:px-3 text-center sm:py-2 rounded-lg font-bold text-[11px] flex items-center gap-1 transition-all duration-200 cursor-pointer ${
              isInCart
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-[#15462C] text-white hover:bg-[#0F3520] shadow-xs active:scale-95'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
            <span>{isInCart ? 'تم الإضافة' : 'شراء الكِتاب'}</span>
          </button>

        </div>

      </div>
    </div>
  );
}
