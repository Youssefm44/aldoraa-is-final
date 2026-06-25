import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from './store/useAppStore';
import { Book } from './types';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import BookCard from './components/BookCard';
import OrderModal from './components/OrderModal';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';
import { BookOpen, Sparkles, Filter, SlidersHorizontal, ArrowLeft, Mail, Phone, MapPin, SearchX, CornerDownLeft, Star, Heart } from 'lucide-react';

export default function App() {
  const {
    books,
    categories,
    selectedCategoryId,
    setSelectedCategoryId,
    searchQuery,
    isAdminLoggedIn,
  } = useAppStore();

  // Selected client cart state
  const [cart, setCart] = useState<{ book: Book; quantity: number }[]>([]);
  const [isOrderPanelOpen, setIsOrderPanelOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  // Cart operations
  const handleAddToCart = (book: Book) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.book.id === book.id);
      if (existing) {
        return prevCart.map((item) =>
          item.book.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { book, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (bookId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.book.id === bookId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Filter books list dynamically
  const filteredBooks = books.filter((book) => {
    const matchesCategory = selectedCategoryId ? book.category_id === selectedCategoryId : true;
    
    const cleanQuery = searchQuery.trim().toLowerCase();
    const matchesSearch = cleanQuery
      ? book.title.toLowerCase().includes(cleanQuery) ||
        (book.description && book.description.toLowerCase().includes(cleanQuery))
      : true;

    return matchesCategory && matchesSearch;
  });

  const selectedCategoryObj = categories.find((c) => c.id === selectedCategoryId);

  return (
    <div className="min-h-screen bg-[#FCFAF5] flex flex-col font-sans" dir="rtl" id="applet-root">
      
      {/* 1. Header */}
      <Header
        onAdminToggle={() => setIsAdminPanelOpen(!isAdminPanelOpen)}
        onCartToggle={() => setIsOrderPanelOpen(true)}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
      />

      {/* 2. Brand Hero Segment - Re-designed with White Top Background, Fast Entry Animation and Prestigious Scholarly Theme */}
      <section className="bg-[#FAF8F5] border-b border-emerald-900/10 text-gray-900 py-10 relative overflow-hidden" id="hero-segment">
        {/* Subtle decorative heritage border line at the top in Deep Scholarly Green */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#123D26]" />
        
        {/* Light subtle decorative pattern and warm background highlights */}
        <div className="absolute inset-0 bg-[radial-gradient(#123d2605_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
        
        {/* Soft emerald ambient glow for a supreme spiritual/scholarly atmosphere */}
        <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-emerald-700/5 blur-3xl pointer-events-none" />
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-emerald-900/5 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-right flex flex-col md:flex-row md:items-center justify-between gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-4 max-w-2xl"
          >
            {/* Elegant label with deep green styling instead of orange */}
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-900/15 text-emerald-950 px-4 py-1 rounded-full text-[11px] font-extrabold w-max mx-auto sm:mx-0 shadow-3xs">
              <Sparkles className="w-3 h-3 text-emerald-800 animate-pulse" />
              <span>الإصدارات الرسمية والوفاق الفقهي المعتمد لعام 1447هـ - 2026م</span>
            </div>

            {/* Huge typographic brand title for "الدرة" */}
            <div className="space-y-2">
              <h1 className="text-6xl md:text-8xl font-black tracking-tight text-[#123D26] leading-none select-none drop-shadow-3xs">
                الدُّرَّة
              </h1>
              <p className="text-sm md:text-md font-extrabold text-emerald-850 tracking-wider flex items-center justify-center sm:justify-start gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-700 animate-ping" />
                الموزع المعتمد والوكيل الحصري بمصر: شركة الدرة الدولية للطباعة والنشر والتوزيع
              </p>
            </div>
            
            {/* Fine print guidelines directly inspired by the official Bin Othaymeen Charity Foundation policies */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-emerald-900/5">
              
              <div className="flex gap-2 text-right">
                <div className="w-5 h-5 rounded bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-900/10 mt-0.5">
                  <Star className="w-3 h-3 text-emerald-800 fill-emerald-800" />
                </div>
                <div className="space-y-0.5">
                  <h5 className="font-extrabold text-[#123D26] text-xs">مطابقة الأصول والوفاق الفقهي</h5>
                  <p className="text-gray-500 text-[10px] sm:text-[11px] leading-relaxed">
                    جميع المجلدات مطبوعة ومصححة بدقة متناهية تحت الإشراف العلمي ومطابقة للنسخ والورثة الشرعيين لمؤسسة الشيخ رحمه الله.
                  </p>
                </div>
              </div>

              <div className="flex gap-2 text-right">
                <div className="w-5 h-5 rounded bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-900/10 mt-0.5">
                  <Sparkles className="w-3 h-3 text-emerald-800" />
                </div>
                <div className="space-y-0.5">
                  <h5 className="font-extrabold text-[#123D26] text-xs">الختم والترميز الرقمي الرسمي</h5>
                  <p className="text-gray-500 text-[10px] sm:text-[11px] leading-relaxed">
                    تحتوي المجلدات على لاصق هولوغرام التوثيق المعتمد لمنع التزييف ولضمان الحصول على النسخة الشرعية المعتمدة.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Distinguished details widget styled with luxury arabesque cream layout (Now styled with deep green theme) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1, ease: "easeOut" }}
            className="bg-white border border-emerald-900/10 rounded-2xl p-6 max-w-sm mx-auto sm:mx-0 text-right space-y-4 shrink-0 shadow-3xs relative"
          >
            <div className="absolute top-3 left-3 text-emerald-900/10 text-2xl font-serif">❦</div>
            <h3 className="font-extrabold text-[#123D26] text-xs flex items-center gap-2 border-b border-emerald-900/5 pb-2">
              <Star className="w-3.5 h-3.5 fill-emerald-700 text-emerald-700" />
              <span>طلب التوريد وتوزيع المحافظات</span>
            </h3>
            <div className="space-y-3 text-xs text-gray-750">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span className="leading-relaxed font-semibold text-[11px] text-gray-600">135 ش مصطفى النحاس، الحي الثامن، مدينة نصر، القاهرة (بجوار مدارس المنهل)</span>
              </div>
              <div className="flex items-center gap-2.5 bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-950/10">
                <Phone className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="font-bold text-emerald-950 text-xs">مبيعات واتساب: 01010557044</span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. Main Body Container workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8" id="primary-content">
        
        {/* Admin CMS interactive Area (In-Page overlay when active) */}
        {isAdminPanelOpen && (
          <div className="animate-fade-in-down">
            <AdminDashboard onClose={() => setIsAdminPanelOpen(false)} />
          </div>
        )}

        {/* Categories, Search & Filter Summary Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-emerald-600/10 shadow-3xs">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-emerald-700 shrink-0" />
            <span className="text-xs text-gray-500">الفلترة الحالية:</span>
            <span className="text-xs font-bold text-emerald-950 bg-emerald-50/70 border border-emerald-500/10 px-3 py-1 rounded-full">
              {selectedCategoryId ? selectedCategoryObj?.name : 'جميع المؤلفات والمجلدات العلمية للشيخ'}
            </span>
          </div>

          {searchQuery && (
            <div className="text-xs text-gray-500">
              نتائج البحث عن: <span className="font-bold text-emerald-900 bg-emerald-50 px-2 py-1 rounded">"{searchQuery}"</span>
            </div>
          )}

          <div className="text-xs text-gray-400">
            يعرض <span className="font-bold font-mono text-[#123D26]">{filteredBooks.length}</span> من أصل <span className="font-bold font-mono text-gray-700">{books.length}</span> كتاب علمي محقَّق
          </div>
        </div>

        {/* PRIMARY SIDEBAR GRID VIEW (SIDEBAR LEFT -> MAIN GRID RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* Left Column (Sidebar categories) */}
          <div className="lg:col-span-1 lg:sticky lg:top-24 space-y-6">
            <Sidebar />

            {/* Quick Contact Widget inside Workspace Sidebar */}
            <div className="bg-[#15462C] text-white rounded-2xl shadow-md p-5 space-y-4 border border-emerald-650/15 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-40 h-40 bg-white/5 rounded-full pointer-events-none" />
              <h4 className="font-extrabold text-sm border-b border-white/10 pb-2">هل لديك استفسار عاجل؟</h4>
              <p className="text-[11px] text-emerald-100 leading-relaxed font-normal">
                سواء كنت تود الاستعلام عن طبعة مباركة أو تفصيل مجلد أو شحن سريع لجميع الأقاليم، تواصل مع مسؤولي المبيعات فورياً.
              </p>
              <div className="space-y-2.5 text-xs">
                <a
                  href="https://wa.me/201010557044"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-emerald-950 text-white hover:bg-emerald-900 transition-colors p-2.5 rounded-xl justify-center font-bold shadow-xs border border-emerald-500/10"
                >
                  <Phone className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span className="font-bold font-mono">واتساب: 01010557044</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (Dynamic Catalog Main Area) */}
          <div className="lg:col-span-3 space-y-6">
            {filteredBooks.length === 0 ? (
              <div className="bg-white rounded-2xl py-20 text-center space-y-4 border border-gray-100 shadow-sm p-8" id="empty-results">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
                  <SearchX className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="font-bold text-gray-800 text-lg">لم نعثر على كتب مطابقة لخيارات الفلترة والبحث</h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
                  يرجى تجربة كلمات بحث بديلة، أو تصفح الأقسام العلمية من القائمة الجانبية اليمنى. يمكنك أيضاً استعادة جميع الكتب بالضغط أدناه.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategoryId(null);
                    useAppStore.getState().setSearchQuery('');
                  }}
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-700 font-bold text-xs text-white rounded-xl shadow-md transition-all cursor-pointer"
                >
                  استعرض شتى مؤلفات الشيخ كاملة
                </button>
              </div>
            ) : (
              <div
                className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5"
                id="books-grid"
              >
                {filteredBooks.map((book) => {
                  const isInCart = cart.some((item) => item.book.id === book.id);
                  return (
                    <BookCard
                      key={book.id}
                      book={book}
                      onAddToCart={handleAddToCart}
                      isInCart={isInCart}
                    />
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </main>

      {/* 4. Footer */}
      <Footer onAdminToggle={() => {
        setIsAdminPanelOpen(true);
        // Scroll to the CMS block smoothly or focus the component
        setTimeout(() => {
          document.getElementById('cms-dashboard')?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }} />

      {/* 5. Checkout / Shopping Cart Modal Drawer */}
      <OrderModal
        isOpen={isOrderPanelOpen}
        onClose={() => setIsOrderPanelOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
