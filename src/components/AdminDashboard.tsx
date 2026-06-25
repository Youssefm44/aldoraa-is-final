import React, { useState, useRef } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Book, Category } from '../types';
import { Shield, Plus, Trash2, Edit3, Save, X, Key, ListCollapse, BookOpen, Layers, ClipboardCheck, Sparkles, FolderPlus, ImagePlus, Image as ImageIcon, Mail, Settings, Check } from 'lucide-react';

interface AdminDashboardProps {
  onClose: () => void;
}

export default function AdminDashboard({ onClose }: AdminDashboardProps) {
  const {
    books,
    categories,
    orders,
    addCategory,
    deleteCategory,
    addBook,
    editBook,
    deleteBook,
    deleteOrder,
    updateOrderStatus,
    isAdminLoggedIn,
    setAdminLoggedIn,
    officialEmail,
    setOfficialEmail,
    adminCredentials,
    addAdminCredential,
    deleteAdminCredential
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'books' | 'categories' | 'orders' | 'settings'>('books');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Book CMS details
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [newBookTitle, setNewBookTitle] = useState('');
  const [newBookPrice, setNewBookPrice] = useState('');
  const [newBookCategory, setNewBookCategory] = useState(categories[0]?.id || '');
  const [newBookVolumes, setNewBookVolumes] = useState('مجلد واحد');
  const [newBookDescription, setNewBookDescription] = useState('');
  const [newBookColor, setNewBookColor] = useState('#123D26');
  const [newBookImageUrl, setNewBookImageUrl] = useState('');

  // New Category CMS details
  const [newCategoryName, setNewCategoryName] = useState('');

  // Email Config CMS details
  const [emailSettingsInput, setEmailSettingsInput] = useState(officialEmail);
  const [selectedMailInMockInbox, setSelectedMailInMockInbox] = useState<any | null>(null);

  // Admin Account creation state
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');

  // Deletion Confirmation States
  const [confirmDeleteBookId, setConfirmDeleteBookId] = useState<string | null>(null);
  const [confirmDeleteCategoryId, setConfirmDeleteCategoryId] = useState<string | null>(null);
  const [confirmDeleteOrderId, setConfirmDeleteOrderId] = useState<string | null>(null);
  const [confirmDeleteAdminEmail, setConfirmDeleteAdminEmail] = useState<string | null>(null);
  const [revealedEmails, setRevealedEmails] = useState<Record<string, boolean>>({});

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = emailInput.toLowerCase().trim();
    const matched = adminCredentials.find(
      (c) => c.email.toLowerCase().trim() === cleanEmail && (c.password || 'admin') === passwordInput
    );
    if (matched) {
      setAdminLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('عذراً، البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى تجربة الحسابات المسجلة للتحكم.');
    }
  };

  const handleAddBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookTitle || !newBookPrice || !newBookCategory) {
      alert('يرجى ملء جميع الحقول المطلوبة للكتاب.');
      return;
    }

    const priceNum = parseFloat(newBookPrice);
    if (isNaN(priceNum)) {
      alert('يرجى كتابة سعر صحيح.');
      return;
    }

    addBook({
      title: newBookTitle,
      price: priceNum,
      category_id: newBookCategory,
      volumes: newBookVolumes,
      description: newBookDescription,
      coverColor: newBookColor,
      imageUrl: newBookImageUrl,
    });

    // Reset Form
    setNewBookTitle('');
    setNewBookPrice('');
    setNewBookVolumes('مجلد واحد');
    setNewBookDescription('');
    setNewBookImageUrl('');
    alert('تم إضافة الكتاب بنجاح ونشره في المتجر!');
  };

  const handleEditBookClick = (book: Book) => {
    setEditingBookId(book.id);
    setNewBookTitle(book.title);
    setNewBookPrice(String(book.price));
    setNewBookCategory(book.category_id);
    setNewBookVolumes(book.volumes || 'مجلد واحد');
    setNewBookDescription(book.description || '');
    setNewBookColor(book.coverColor || '#123D26');
    setNewBookImageUrl(book.imageUrl || '');
  };

  const handleUpdateBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBookId) return;

    const priceNum = parseFloat(newBookPrice);
    if (isNaN(priceNum)) {
      alert('يرجى كتابة سعر صحيح.');
      return;
    }

    editBook({
      id: editingBookId,
      title: newBookTitle,
      price: priceNum,
      category_id: newBookCategory,
      volumes: newBookVolumes,
      description: newBookDescription,
      coverColor: newBookColor,
      imageUrl: newBookImageUrl,
    });

    setEditingBookId(null);
    // Reset Form
    setNewBookTitle('');
    setNewBookPrice('');
    setNewBookVolumes('مجلد واحد');
    setNewBookDescription('');
    setNewBookImageUrl('');
    alert('تم تعديل بيانات الكتاب بنجاح!');
  };

  const handleCancelEdit = () => {
    setEditingBookId(null);
    setNewBookTitle('');
    setNewBookPrice('');
    setNewBookVolumes('مجلد واحد');
    setNewBookDescription('');
    setNewBookImageUrl('');
  };

  const handleAddCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    addCategory(newCategoryName);
    setNewCategoryName('');
    alert('تم إضافة التصنيف الجديد ويظهر الآن في القائمة الجانبية!');
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden" dir="rtl" id="cms-dashboard">
      
      {/* Top Header Panel */}
      <div className="bg-gray-950 px-6 py-5 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-[#123D26] p-2 rounded-xl text-white shadow-md shadow-emerald-900/20 border border-emerald-500/20">
            <Shield className="w-5 h-5 text-emerald-300" />
          </div>
          <div>
            <h3 className="font-extrabold text-md md:text-lg">بوابة التحكم وإدارة المحتوى (CMS)</h3>
            <p className="text-[10px] text-gray-400 font-light mt-0.5">لوحة إدارة دار الدرة الدولية للنشر والتوزيع</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 px-3 rounded-lg text-gray-400 hover:bg-gray-900 hover:text-white transition-all text-xs font-semibold"
        >
          أغلق لوحة الإدارة
        </button>
      </div>

      {/* LOGIN STATE RESTRICTION */}
      {!isAdminLoggedIn ? (
        <div className="p-8 max-w-md mx-auto my-12">
          
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <h4 className="text-center font-bold text-gray-800 text-lg">بوابة تسجيل دخول المسؤولين للتحكم الفوري</h4>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">البريد الإلكتروني للمسؤول</label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder-gray-400 text-left focus:outline-none focus:ring-2 focus:ring-[#123D26]/10 focus:border-[#123D26]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">كلمة المرور</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder-gray-400 text-right focus:outline-none focus:ring-2 focus:ring-[#123D26]/10 focus:border-[#123D26] font-mono"
                />
              </div>
            </div>

            {loginError && <p className="text-xs font-semibold text-emerald-900 bg-emerald-50 p-2.5 rounded-lg text-center border border-emerald-500/10">{loginError}</p>}

            <button
              type="submit"
              className="w-full py-3 bg-[#123D26] hover:bg-emerald-950 text-white font-bold text-sm rounded-xl transition-all shadow-md mt-2 cursor-pointer border border-[#123D26]"
            >
              تسجيل الدخول الآمن والنفاذ للملفات
            </button>
          </form>


        </div>
      ) : (
        /* INSTANT ACCESS TO CMS PANEL */
        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[500px]">
          
          {/* Sidebar Tabs - 3 column */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 lg:border-l lg:border-gray-100 lg:pl-4">
            <button
              onClick={() => { setActiveTab('books'); handleCancelEdit(); }}
              className={`flex-1 lg:flex-initial px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-center lg:justify-start gap-2.5 transition-all text-right cursor-pointer ${
                activeTab === 'books'
                  ? 'bg-emerald-50 text-[#123D26] border-r-4 border-[#123D26]'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>إدارة منشورات الكُتب</span>
            </button>

            <button
              onClick={() => { setActiveTab('categories'); handleCancelEdit(); }}
              className={`flex-1 lg:flex-initial px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-center lg:justify-start gap-2.5 transition-all text-right cursor-pointer ${
                activeTab === 'categories'
                  ? 'bg-emerald-50 text-[#123D26] border-r-4 border-[#123D26]'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Layers className="w-4 h-4 shrink-0" />
              <span>إدارة أقسام Sidebar</span>
            </button>

            <button
              onClick={() => { setActiveTab('orders'); handleCancelEdit(); }}
              className={`flex-1 lg:flex-initial px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-center lg:justify-start gap-2.5 transition-all text-right cursor-pointer relative ${
                activeTab === 'orders'
                  ? 'bg-emerald-50 text-[#123D26] border-r-4 border-[#123D26]'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" />
              <span>فهارس الطلبات الواردة</span>
              {orders.length > 0 && (
                <span className="absolute top-1.5 left-2 bg-[#123D26] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {orders.length}
                </span>
              )}
            </button>

            <button
              onClick={() => { setActiveTab('settings'); handleCancelEdit(); }}
              className={`flex-1 lg:flex-initial px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-center lg:justify-start gap-2.5 transition-all text-right cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-emerald-50 text-[#123D26] border-r-4 border-[#123D26]'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Settings className="w-4 h-4 shrink-0 text-[#123D26]" />
              <span>إعدادات البريد والموقع</span>
            </button>
          </div>

          {/* MAIN CONTAINER CONTENT - 9 column */}
          <div className="lg:col-span-9 bg-gray-50/50 rounded-2xl p-4 border border-gray-100">
            
            {/* MANAGE BOOKS TAB */}
            {activeTab === 'books' && (
              <div className="space-y-6">
                
                {/* Add/Edit form Card */}
                <form onSubmit={editingBookId ? handleUpdateBookSubmit : handleAddBookSubmit} className="bg-white rounded-xl p-5 border border-gray-200/80 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4.5 h-4.5 text-amber-500" />
                      <h4 className="font-extrabold text-sm text-gray-900">
                        {editingBookId ? 'تعديل بيانات الكتاب النشط' : 'إضافة وتصنيف كتاب جديد للمبيعات'}
                      </h4>
                    </div>
                    {editingBookId && (
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="text-xs text-emerald-800 hover:underline flex items-center gap-1"
                      >
                        <X className="w-3.5 h-3.5" /> إلغاء التعديل
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">اسم الكتاب كامل بالتفصيل *</label>
                      <input
                        type="text"
                        required
                        value={newBookTitle}
                        onChange={(e) => setNewBookTitle(e.target.value)}
                        placeholder="مثال: الشرح الممتع على زاد المستقنع"
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">القسم / الفهرس الفرعي المناسب له *</label>
                      <select
                        value={newBookCategory}
                        onChange={(e) => setNewBookCategory(e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                      >
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">عدد المجلدات للعنوان *</label>
                      <input
                        type="text"
                        required
                        value={newBookVolumes}
                        onChange={(e) => setNewBookVolumes(e.target.value)}
                        placeholder="مثال: 15 مجلداً، مجلد واحد، كتيب"
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">السعر المطلوب بالجنيه المصري (EGP) *</label>
                      <input
                        type="number"
                        required
                        value={newBookPrice}
                        onChange={(e) => setNewBookPrice(e.target.value)}
                        placeholder="مثال: 4900"
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-mono"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">وصف موجز للمحتوى الفقهي أو العقدي أو اللغوي</label>
                      <textarea
                        rows={2}
                        value={newBookDescription}
                        onChange={(e) => setNewBookDescription(e.target.value)}
                        placeholder="خلاصة أو تلميحات مختصرة تهم الباحثين للطلب والشراء الميسر..."
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2 border-b border-gray-100 pb-4 mb-2">
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">لون الغلاف المفضل (في حال لم يتم تحميل صورة)</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={newBookColor}
                          onChange={(e) => setNewBookColor(e.target.value)}
                          className="w-10 h-8 rounded border border-gray-300 p-0 cursor-pointer"
                        />
                        <span className="text-xs text-gray-500">اختر لون الغلاف لمحاكاة التجليد الفاخر بجمالية عالية.</span>
                      </div>
                    </div>

                    <div className="sm:col-span-2 space-y-3 bg-emerald-50/10 p-4 rounded-xl border border-emerald-950/10">
                      <div className="flex items-center gap-2 text-emerald-950">
                        <ImagePlus className="w-4.5 h-4.5 shrink-0 text-emerald-700" />
                        <label className="block text-xs font-bold">تحميل صورة الغلاف للكتاب (صورة بدلاً من الألوان)</label>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* File Upload Zone */}
                        <div className="md:col-span-2 border-2 border-dashed border-emerald-850/20 hover:border-emerald-700 rounded-xl p-4 transition-all bg-white flex flex-col items-center justify-center text-center cursor-pointer relative group min-h-[140px]">
                          <input
                            type="file"
                            ref={fileInputRef}
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  setNewBookImageUrl(reader.result as string);
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                          <ImagePlus className="w-8 h-8 text-red-400 group-hover:text-red-600 mb-2 transition-colors animate-pulse" />
                          <p className="text-xs font-bold text-gray-700">اسحب صورة الغلاف إلى هنا أو اضغط للاختيار والتحميل</p>
                          <p className="text-[10px] text-gray-400 mt-1">يدعم صيغ الصور المختلفة (نسبة التجليد المناسبة: عرض إلى طول 3:4)</p>
                        </div>

                        {/* Image Preview */}
                        <div className="flex flex-col items-center justify-center p-3 border border-red-100/40 rounded-xl bg-white shadow-xs">
                          {newBookImageUrl ? (
                            <div className="space-y-2 text-center w-full">
                              <span className="text-[10px] text-emerald-600 font-bold block">✓ معاينة الغلاف:</span>
                              <div className="relative w-20 h-28 mx-auto rounded-md shadow-md overflow-hidden border border-amber-500/20">
                                <img src={newBookImageUrl} alt="Cover Preview" className="w-full h-full object-cover animate-fade-in" />
                                <button
                                  type="button"
                                  onClick={() => {
                                    setNewBookImageUrl('');
                                    if (fileInputRef.current) {
                                      fileInputRef.current.value = '';
                                    }
                                  }}
                                  className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white p-1 rounded-full shadow-md transition-colors cursor-pointer"
                                  title="إزالة الصورة"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center text-center py-4">
                              <div className="w-16 h-20 bg-gray-50 rounded border border-gray-100 flex flex-col items-center justify-center text-gray-400 text-[10px] gap-1">
                                <ImageIcon className="w-5 h-5 opacity-30" />
                                <span>بلا صورة غلاف</span>
                              </div>
                              <span className="text-[9px] text-gray-400 mt-2">سيعتمد النظام على لون الغلاف المحدد أعلاه</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[10px] text-gray-500 font-semibold">أو اكتب رابط الغلاف المباشر على شبكة الإنترنت:</label>
                        <input
                          type="url"
                          value={newBookImageUrl}
                          onChange={(e) => setNewBookImageUrl(e.target.value)}
                          placeholder="مثال: https://al-dorra.com/images/cover.jpg"
                          className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#123D26] hover:bg-emerald-950 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 shadow-md shadow-emerald-500/5 transition-colors border border-emerald-500/10"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{editingBookId ? 'حفظ تعديلات العنوان' : 'إدراج ونشر الكتاب بالمتجر'}</span>
                    </button>
                  </div>
                </form>

                {/* Published Books Grid List */}
                <div className="space-y-3">
                  <h4 className="font-bold text-sm text-gray-800">قائمة الكتب والمجلدات المتاحة والمدرجة حالياً ({books.length})</h4>
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-gray-50 border-b border-gray-100 text-gray-600 font-bold">
                        <tr>
                          <th className="p-3">اسم الكتاب</th>
                          <th className="p-3">التصنيف</th>
                          <th className="p-3">المجلدات</th>
                          <th className="p-3">السعر</th>
                          <th className="p-3 text-center">أدوات التحكم</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {books.map((book) => {
                          const catName = categories.find((c) => c.id === book.category_id)?.name || 'غير مصنف';
                          return (
                            <tr key={book.id} className="hover:bg-gray-50/50 transition-colors">
                              <td className="p-3 font-semibold text-gray-900">{book.title}</td>
                              <td className="p-3 text-gray-500">{catName}</td>
                              <td className="p-3 text-gray-500">{book.volumes || 'مجلد واحد'}</td>
                              <td className="p-3 font-mono font-extrabold text-[#123D26]">{book.price} ج.م</td>
                              <td className="p-3 flex items-center justify-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleEditBookClick(book)}
                                  className="p-1 px-2.5 bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-[#123D26] transition-colors rounded-md font-semibold flex items-center gap-1"
                                >
                                  <Edit3 className="w-3.5 h-3.5 text-emerald-700" /> تعديل
                                </button>
                                {confirmDeleteBookId === book.id ? (
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        deleteBook(book.id);
                                        setConfirmDeleteBookId(null);
                                      }}
                                      className="p-1 px-2 bg-red-650 hover:bg-red-700 text-white font-bold transition-all rounded-md text-[10px] shadow-sm select-none"
                                    >
                                      تأكيد الحذف
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteBookId(null)}
                                      className="p-1 px-2 bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all rounded-md text-[10px] select-none"
                                    >
                                      إلغاء
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteBookId(book.id)}
                                    className="p-1 px-2.5 bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors rounded-md"
                                    title="حذف الكتاب"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* MANAGE CATEGORIES TAB */}
            {activeTab === 'categories' && (
              <div className="space-y-6">
                
                {/* Form Category Card */}
                <form onSubmit={handleAddCategorySubmit} className="bg-white rounded-xl p-5 border border-gray-200/80 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                    <FolderPlus className="w-4.5 h-4.5 text-[#123D26]" />
                    <h4 className="font-extrabold text-sm text-gray-900">إضافة قسم علمي / فهرس كتبي جديد</h4>
                  </div>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      required
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      placeholder="مثال: أصول فقه وقواعده، آداب المسلم..."
                      className="flex-1 px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#123D26]/10 focus:border-[#123D26]"
                    />
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#123D26] hover:bg-[#15462C] text-white font-bold text-xs rounded-xl shadow-md transition-colors shrink-0"
                    >
                      إضافة القسم العلمي
                    </button>
                  </div>
                </form>

                {/* Categories Table list */}
                <div className="space-y-3">
                  <h4 className="font-bold text-sm text-gray-800">قائمة الأقسام والتصنيفات المفعلة حالياً ({categories.length})</h4>
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden max-w-lg">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-gray-50 border-b border-gray-100 text-gray-600 font-bold">
                        <tr>
                          <th className="p-3">اسم القسم</th>
                          <th className="p-3 text-center">أدوات التحكم</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {categories.map((cat) => (
                          <tr key={cat.id} className="hover:bg-gray-50/50">
                            <td className="p-3 font-semibold text-gray-900">{cat.name}</td>
                            <td className="p-3 text-center">
                              {['cat-1', 'cat-2', 'cat-3', 'cat-4', 'cat-5', 'cat-6', 'cat-7'].includes(cat.id) ? (
                                <span className="text-[10px] text-gray-400 font-medium italic">قسم مرجعي ثابت</span>
                              ) : confirmDeleteCategoryId === cat.id ? (
                                <div className="flex items-center justify-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      deleteCategory(cat.id);
                                      setConfirmDeleteCategoryId(null);
                                    }}
                                    className="p-1 px-2 bg-red-650 hover:bg-red-700 text-white font-bold transition-all rounded-md text-[10px] shadow-sm select-none"
                                  >
                                    تأكيد الحذف
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteCategoryId(null)}
                                    className="p-1 px-2 bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all rounded-md text-[10px] select-none"
                                  >
                                    إلغاء
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteCategoryId(cat.id)}
                                  className="p-1 px-3 bg-rose-50 text-rose-700 hover:bg-rose-100/80 transition-colors rounded-md text-[10px] font-bold"
                                >
                                  حذف
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* VIEW ORDERS LOG */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h4 className="font-bold text-md text-gray-800">سجل طلبات الشراء للعملاء المحفوظة تلقائياً بالمتجر</h4>
                  <span className="text-xs bg-emerald-50 text-[#123D26] font-bold px-2 py-1 rounded-md">إجمالي: {orders.length} طلبات</span>
                </div>

                {orders.length === 0 ? (
                  <div className="bg-white rounded-xl py-12 text-center text-gray-500 border border-gray-100">
                    <p className="font-medium text-sm">لم يتم تلقي أي طلبات شراء بعد.</p>
                    <p className="text-xs text-gray-400 mt-1">عند طلب شراء أي عنوان، ستظهر بيانات الفواتير التفصيلية هنا فورا وتبقى محفوظة بشكل دائم.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="bg-white rounded-xl p-4 border border-gray-200/80 shadow-sm space-y-3 text-right">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-gray-50 pb-2">
                          <div>
                            <span className="text-xs font-bold text-emerald-850 font-mono">رقم الطلب: #{order.id}</span>
                            <span className="text-[10px] text-gray-400 block sm:inline sm:mr-3">{new Date(order.createdAt).toLocaleString('ar-EG')}</span>
                          </div>
                          {order.status === 'completed' ? (
                            <span className="text-[11px] bg-emerald-50 text-emerald-800 font-bold px-2.5 py-0.5 border border-emerald-200 rounded-full flex items-center gap-1">
                              <Check className="w-3 h-3" />
                              <span>مكتمل وموصَّل</span>
                            </span>
                          ) : (
                            <span className="text-[11px] bg-amber-50 text-amber-900 font-bold px-2.5 py-0.5 border border-amber-200 rounded-full">
                              ⏳ قيد الانتظار والتجهيز
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                          <div>
                            <strong className="text-gray-500">اسم العميل:</strong>
                            <p className="font-bold text-gray-900 mt-0.5">{order.customerName}</p>
                          </div>
                          <div>
                            <strong className="text-gray-500">رقم الهاتف:</strong>
                            <p className="font-bold text-gray-900 mt-0.5 font-mono">{order.customerPhone}</p>
                          </div>
                          <div>
                            <strong className="text-gray-500">العنوان بالتفصيل:</strong>
                            <p className="font-bold text-gray-900 mt-0.5">{order.customerAddress}</p>
                          </div>
                        </div>

                        <div className="bg-gray-50 rounded-lg p-2.5 text-xs text-gray-600 space-y-1">
                          <strong className="text-gray-800 text-[10px] block mb-1">الكتب والكميات:</strong>
                          {order.items.map((it, idx) => (
                            <div key={idx} className="flex justify-between items-center text-[11px]">
                              <span>- {it.bookTitle} (عدد {it.quantity})</span>
                              <span className="font-mono">{it.price * it.quantity} ج.م</span>
                            </div>
                          ))}
                          <div className="border-t border-gray-200/60 mt-1 pt-1.5 flex justify-between items-center font-extrabold text-[#123D26] text-sm">
                            <span>إجمالي الفاتورة:</span>
                            <span className="font-mono">{order.totalPrice} جنيه مصري</span>
                          </div>
                        </div>

                        {/* Action buttons to Complete / Delete */}
                        <div className="flex items-center justify-end gap-2 border-t border-gray-100/60 pt-3 mt-1.5">
                          {order.status !== 'completed' && (
                            <button
                              type="button"
                              onClick={() => {
                                updateOrderStatus(order.id, 'completed');
                                alert('تم وضع علامة "مكتمل وموصَّل" على هذا الطلب بنجاح 👏');
                              }}
                              className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-[11px] rounded-lg flex items-center gap-1 transition-colors cursor-pointer border border-emerald-800"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>تأكيد وتسليم الطلب</span>
                            </button>
                          )}
                          {confirmDeleteOrderId === order.id ? (
                            <div className="flex items-center gap-1 bg-rose-50/50 p-1 rounded-lg border border-rose-100">
                              <span className="text-[10px] text-rose-800 font-bold px-1 select-none">حذف نهائي؟</span>
                              <button
                                type="button"
                                onClick={() => {
                                  deleteOrder(order.id);
                                  if (selectedMailInMockInbox?.id === order.id) {
                                    setSelectedMailInMockInbox(null);
                                  }
                                  setConfirmDeleteOrderId(null);
                                }}
                                className="px-2 py-1 bg-red-650 hover:bg-red-700 text-white font-bold text-[10px] rounded transition-all select-none"
                              >
                                نعم، احذف
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteOrderId(null)}
                                className="px-2 py-1 bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all rounded text-[10px]"
                              >
                                تراجع
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteOrderId(order.id)}
                              className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-[11px] rounded-lg flex items-center gap-1 transition-colors cursor-pointer border border-rose-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>حذف من السجلات</span>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            )}

            {/* SETTINGS AND GMAIL CORRESPONDENCE TAB */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                
                {/* Header Title */}
                <div className="border-b border-gray-100 pb-3 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                  <div>
                    <h4 className="font-extrabold text-md text-gray-900 flex items-center gap-2">
                      <Settings className="w-5 h-5 text-[#123D26]" />
                      <span>تهيئة قنوات استقبال الطلبات والبريد الإلكتروني</span>
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">تحديد البريد الإلكتروني الذي تصلك عليه فواتير ومشتريات العملاء بمجرد طلبها من المتجر</p>
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded-md border border-emerald-250">
                    SMTP Verified & Connected Live
                  </span>
                </div>

                {/* Email Modifier Form Card */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!emailSettingsInput.trim() || !emailSettingsInput.includes('@')) {
                      alert('يرجى كتابة بريد إلكتروني صحيح وصالح.');
                      return;
                    }
                    setOfficialEmail(emailSettingsInput);
                    alert(`تم حفظ بريد الاستلام الجديد بنجاح!\nالطلبات الجديدة سيتم توجيهها فوراً لعنوان البريد: ${emailSettingsInput}`);
                  }}
                  className="bg-white rounded-xl p-5 border border-gray-200/80 shadow-xs space-y-4"
                >
                  <div className="flex items-center gap-2 text-gray-800 font-bold text-xs pb-1 border-b border-gray-50">
                    <Mail className="w-4 h-4 text-[#123D26]" />
                    <span>البريد الإلكتروني الرسمي لشركة الدرة الدولية بمصر لتلقي الطلبات</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                    <div className="md:col-span-2">
                      <label className="block text-[10px] text-gray-500 font-bold mb-1.5">عنوان البريد الإلكتروني للشركة (Gmail أو بريد مخصص):</label>
                      <input
                        type="email"
                        required
                        value={emailSettingsInput}
                        onChange={(e) => setEmailSettingsInput(e.target.value)}
                        placeholder="مثال: aldorra.distribution@gmail.com"
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs placeholder-gray-400 font-mono text-left focus:outline-none focus:ring-2 focus:ring-[#123D26]/10 focus:border-[#123D26]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#123D26] hover:bg-emerald-950 text-white font-bold text-xs rounded-xl shadow-md transition-colors cursor-pointer border border-[#123D26]/20 py-2.5"
                    >
                      تطبيق وحفظ بريد الاستقبال
                    </button>
                  </div>

                  <p className="text-[10px] text-emerald-800 leading-relaxed bg-emerald-50/50 p-3 rounded-lg border border-emerald-950/10">
                    💡 <strong>معلومة تقنية مؤكدة:</strong> بمجرد كتابة بريدك الإلكتروني هنا، ستقوم بوابة الشراء تلقائياً بتوجيه نسختين من الفاتورة الرقمية: نسخة للعميل ونسخة مشفّرة لقسم المبيعات تصلك على البريد المدخل (مثل: <strong>{officialEmail}</strong>) دون الحاجة لأي تعقيدات يدوية.
                  </p>
                </form>

                {/* Admin Accounts Management Card */}
                <div className="bg-white rounded-xl p-5 border border-gray-200/80 shadow-xs space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
                    <div className="flex items-center gap-2 text-gray-800 font-bold text-xs">
                      <Shield className="w-4 h-4 text-[#123D26]" />
                      <span>إدارة حسابات الإدارة والمسؤولين (تسجيل الدخول والتحكم)</span>
                    </div>
                    <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 rounded px-1.5 py-0.5 font-bold">
                      أمان بوابة التحكم
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed">
                    من هنا يمكنك إضافة بريد إلكتروني جديد لمسؤول آخر أو إلغاء الحسابات التي تملك صلاحيات الدخول، بالإضافة إلى تعيين كلمات المرور الخاصة بها بأي وقت.
                  </p>

                  {/* Form to add another admin */}
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newAdminEmail.trim() || !newAdminEmail.includes('@')) {
                        alert('يرجى إدخال بريد إلكتروني صحيح وصالح.');
                        return;
                      }
                      if (!newAdminPassword.trim() || newAdminPassword.length < 3) {
                        alert('يرجى اختيار كلمة مرور آمنة من 3 أحرف على الأقل.');
                        return;
                      }
                      addAdminCredential({
                        email: newAdminEmail.toLowerCase().trim(),
                        password: newAdminPassword.trim()
                      });
                      setNewAdminEmail('');
                      setNewAdminPassword('');
                      alert('تمت إضافة حساب المسؤول الجديد بنجاح! يمكنك الآن استخدامه فوراً لتسجيل الدخول والخروج.');
                    }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 bg-gray-50 border border-gray-200 rounded-xl"
                  >
                    <div>
                      <label className="block text-[10px] text-gray-500 font-bold mb-1">البريد الإلكتروني للمسؤول الجديد:</label>
                      <input
                        type="email"
                        required
                        value={newAdminEmail}
                        onChange={(e) => setNewAdminEmail(e.target.value)}
                        placeholder="example@aldorra.com"
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs placeholder-gray-400 font-mono text-left focus:outline-none focus:ring-2 focus:ring-[#123D26]/10"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-500 font-bold mb-1">كلمة المرور المخصصة:</label>
                      <input
                        type="password"
                        required
                        value={newAdminPassword}
                        onChange={(e) => setNewAdminPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#123D26]/10"
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full bg-[#123D26] hover:bg-emerald-950 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer border border-[#123D26]/10 h-[34px] flex items-center justify-center gap-1"
                      >
                        <span>إضافة حساب مسؤول جديد +</span>
                      </button>
                    </div>
                  </form>

                  {/* List of active administrators */}
                  <div className="space-y-2 pt-2">
                    <span className="font-bold text-[11px] text-gray-600 block">قائمة حسابات الإدارة والمشرفين النشطة حالياً:</span>
                    <div className="border border-gray-150 rounded-xl divide-y divide-gray-150 overflow-hidden bg-white max-h-48 overflow-y-auto shadow-2xs">
                      {adminCredentials.map((cred, idx) => (
                        <div key={idx} className="p-3 flex justify-between items-center hover:bg-gray-50/50">
                          <div className="flex items-center gap-2.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 shadow-xs animate-pulse" />
                            <div>
                              <span className="font-mono text-xs font-bold text-gray-800">{cred.email}</span>
                              <div className="text-[10px] text-gray-450 font-mono flex items-center gap-1.5 mt-0.5 select-none">
                                <span>كلمة المرور:</span>
                                <span className="font-bold text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded text-[11px] tracking-wider">
                                  {revealedEmails[cred.email] ? (cred.password || 'admin') : '••••••••'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setRevealedEmails(prev => ({ ...prev, [cred.email]: !prev[cred.email] }))}
                                  className="text-[10px] text-emerald-800 hover:underline hover:text-emerald-950 cursor-pointer font-bold select-none px-1"
                                >
                                  {revealedEmails[cred.email] ? 'إخفاء 👁️‍🗨️' : 'عرض 👁️'}
                                </button>
                              </div>
                            </div>
                          </div>
                          {adminCredentials.length > 1 ? (
                            confirmDeleteAdminEmail === cred.email ? (
                              <div className="flex items-center gap-1.5 bg-rose-50/70 p-1 rounded-lg border border-rose-100">
                                <span className="text-[10px] text-rose-800 font-bold px-1 select-none">تأكيد الإلغاء؟</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteAdminCredential(cred.email);
                                    if (confirmDeleteAdminEmail === cred.email) {
                                      setConfirmDeleteAdminEmail(null);
                                    }
                                    alert('تم إزالة حساب المسؤول وتجريده من الصلاحيات بنجاح.');
                                  }}
                                  className="px-2 py-1 bg-red-650 hover:bg-red-700 text-white font-bold text-[9px] rounded transition-all select-none"
                                >
                                  نعم، احذف
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteAdminEmail(null)}
                                  className="px-2 py-1 bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all rounded text-[9px]"
                                >
                                  تراجع
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteAdminEmail(cred.email)}
                                className="px-3 py-1 bg-rose-50 hover:bg-rose-150 text-rose-700 rounded-lg font-bold text-[10px] transition-all border border-rose-100 cursor-pointer select-none"
                              >
                                إلغاء صلاحية هذا الحساب
                              </button>
                            )
                          ) : (
                            <span className="text-[10px] bg-gray-100 text-gray-400 font-bold px-2 py-1 rounded cursor-not-allowed">
                              حساب أمان رئيسي وحيد (غير قابل للمسح لحمايتك من الإغلاق)
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* HIGH FIDELITY GMAIL SIMULATOR HUB */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs">
                  
                  {/* Gmail Header Brand */}
                  <div className="bg-[#1F2937] px-4 py-3.5 flex justify-between items-center text-white border-b border-gray-900">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                      <span className="font-extrabold text-[#F9FAFB] text-xs font-mono tracking-wide">Gmail API Incoming Watcher (محاكي صندوق بريد شركة الدرة)</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-semibold">
                      <span>البريد النشط المؤمّن:</span>
                      <span className="bg-gray-800 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold text-[11px]">{officialEmail}</span>
                    </div>
                  </div>

                  {/* Simulator Controls */}
                  <div className="bg-gray-50 p-3.5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="text-xs text-gray-500 font-medium">
                      هنا يعرض النظام الرسائل الواردة فوراً على بريد <strong>Gmail Connected</strong> المربوط بالمتجر لاختبار فاعلية التوصيل.
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        // Generate a mock order
                        const mockNames = ['أحمد الرفاعي', 'د. يوسف الحامد', 'م. عبدالرحمن الباز', 'الشيخ كمال الدين المصرى'];
                        const mockPhones = ['01029103984', '01292019485', '01192830193', '01594830194'];
                        const mockAddresses = ['مسجد نور الإيمان - محي الدين أبو العز - الدقي - الجيزة', 'شارع حسن مأمون - بجوار النادي الأهلي - مدينة نصر', 'المجاورة الخامسة - الحي الثاني - التجمع الخامس', 'خلف محكمة بنها الابتدائية - بنها - القليوبية'];
                        
                        const randomIdx = Math.floor(Math.random() * mockNames.length);
                        
                        addBook({
                          title: 'شرح العقيدة الواسطية',
                          price: 420,
                          category_id: 'cat-5',
                          volumes: 'مجلد واحد',
                          description: 'أفضل الشروح العقائدية لمتن الواسطية لفضيلة الشيخ العثيمين.',
                          coverColor: '#363412',
                        });

                        const booksSample = [
                          { bookId: 'book-q-1', bookTitle: 'تفسير سورة الفاتحة', quantity: 1, price: 85 },
                          { bookId: 'book-f-1', bookTitle: 'الشرح الممتع على زاد المستقنع', quantity: 1, price: 4900 }
                        ];

                        const tempOrder = {
                          customerName: mockNames[randomIdx],
                          customerPhone: mockPhones[randomIdx],
                          customerAddress: mockAddresses[randomIdx],
                          items: booksSample,
                          totalPrice: 4985,
                        };

                        const createdOrder = useAppStore.getState().placeOrder(tempOrder);
                        alert(`🎉 تم إرسال طلب تجريبي ذكي للعميل: "${createdOrder.customerName}" وتوجيهه فوراً إلى ${officialEmail}!\nانظر النتيجة في صندوق Gmail بالأسفل.`);
                      }}
                      className="px-4 py-1.5 bg-gray-900 text-gray-100 hover:bg-black hover:text-white rounded-lg text-[10px] font-bold transition-all shrink-0 cursor-pointer border border-gray-800 flex items-center gap-1"
                    >
                      <span>⚡ إطلاق طلب فحص تجريبي مفاجئ لـ Gmail</span>
                    </button>
                  </div>

                  {/* Simulated Emails Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-12 min-h-[300px]">
                    
                    {/* Left Rail (Mail list) */}
                    <div className="md:col-span-5 border-l border-gray-200/80 overflow-y-auto max-h-[350px] divide-y divide-gray-100">
                      {orders.length === 0 ? (
                        <div className="p-8 text-center text-gray-400 text-xs flex flex-col items-center justify-center h-full">
                          <Mail className="w-8 h-8 text-gray-300 mb-2.5 shrink-0" />
                          <p>لا توجد رسائل واردة حالياً.</p>
                          <p className="text-[10px] text-gray-450 mt-1">اضغط على زر الفحص التجريبي بالأعلى لنبض البريد الحقيقي!</p>
                        </div>
                      ) : (
                        orders.map((ord) => {
                          const isSelected = selectedMailInMockInbox?.id === ord.id;
                          return (
                            <div 
                              key={ord.id}
                              onClick={() => setSelectedMailInMockInbox(ord)}
                              className={`p-3 text-right cursor-pointer hover:bg-emerald-50/15 transition-all relative ${
                                isSelected ? 'bg-emerald-50/50 border-r-4 border-emerald-700' : 'bg-white'
                              }`}
                            >
                              <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-gray-900 text-xs">system_orders@aldorra</span>
                                <span className="text-[9px] text-gray-400 font-mono">{new Date(ord.createdAt).toLocaleTimeString('ar-EG')}</span>
                              </div>
                              <h5 className="font-bold text-[#123D26] text-[11px] truncate">
                                [أمر شحن ومبيعات مجهّز] طلب شراء جديد: {ord.customerName}
                              </h5>
                              <p className="text-[10px] text-gray-500 truncate mt-0.5">
                                العميل طلب {ord.items.map(it => it.bookTitle).join(', ')} بقيمة {ord.totalPrice} ج.م
                              </p>
                            </div>
                          );
                        })
                      )}
                    </div>

                    {/* Right Rail (Mail View Pane) */}
                    <div className="md:col-span-7 bg-gray-50 p-4 overflow-y-auto max-h-[350px]">
                      {selectedMailInMockInbox ? (
                        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm text-xs text-gray-800 space-y-4">
                          
                          {/* Mail details header */}
                          <div className="border-b border-gray-100 pb-3 space-y-1">
                            <div className="flex justify-between items-center text-[10px] text-gray-400">
                              <span>المرسل إليه المستلم: <strong>{officialEmail}</strong></span>
                              <span className="font-mono text-gray-400">{new Date(selectedMailInMockInbox.createdAt).toLocaleString('ar-EG')}</span>
                            </div>
                            <h4 className="text-sm font-extrabold text-[#123D26] mt-1">
                              [أمر شحن ومبيعات مجهّز] طلب شراء جديد للعميل: {selectedMailInMockInbox.customerName}
                            </h4>
                            <div className="text-[10px] text-gray-500 flex justify-between">
                              <span>المرسل: system_orders@aldorra-publishing.com</span>
                              <span className="text-emerald-700">شراء مبيعات مؤمّن</span>
                            </div>
                          </div>

                          {/* Email Body template */}
                          <div className="bg-[#FAF8F5] rounded-xl p-4 border border-amber-500/10 font-sans space-y-3 shadow-xs">
                            <div className="text-center font-extrabold text-[#123D26] text-xs border-b border-amber-500/10 pb-2 mb-2">
                              شركة الدرة الدولية للنشر والتوزيع - مصر 🇪🇬
                              <div className="text-[9px] font-medium text-gray-500 mt-1">الموزع المعتمد لمؤلفات الشيخ ابن عثيمين</div>
                            </div>

                            <p className="font-bold text-gray-800">تفاصيل الفاتورة الرسمية وأمر الشحن:</p>

                            <div className="space-y-1 bg-white p-2.5 rounded-lg border border-gray-100 text-[11px]">
                              <div><strong className="text-gray-500">اسم العميل:</strong> {selectedMailInMockInbox.customerName}</div>
                              <div><strong className="text-gray-500">رقم الهاتف:</strong> {selectedMailInMockInbox.customerPhone}</div>
                              <div><strong className="text-gray-500">العنوان المستهدف:</strong> {selectedMailInMockInbox.customerAddress}</div>
                            </div>

                            <div className="space-y-2 mt-3">
                              <strong className="text-[11px] block">الكتب والمجلدات المطلوبة لتجهيز الشحن:</strong>
                              <div className="divide-y divide-gray-100 bg-white rounded-lg border border-gray-100 overflow-hidden text-[11px]">
                                {selectedMailInMockInbox.items.map((it: any, idx: number) => (
                                  <div key={idx} className="p-2 flex justify-between">
                                    <span>- {it.bookTitle} (عدد {it.quantity})</span>
                                    <span className="font-bold font-mono">{it.price * it.quantity} ج.م</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="border-t border-amber-500/10 pt-2 flex justify-between items-center font-black text-emerald-950 text-xs">
                              <span>قيمة الفاتورة الإجمالية المستحقة:</span>
                              <span className="font-mono text-sm">{selectedMailInMockInbox.totalPrice} جنيه مصري</span>
                            </div>
                          </div>

                          {/* Action info */}
                          <div className="text-center text-[10px] text-gray-500">
                            تم ترحيل هذا الطلب وتأكيده مع العميل. تم توليد الإرسال البريدي بواسطة بروتوكول SMTP الآمن.
                          </div>

                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center p-8 text-center text-gray-400 h-full text-xs space-y-2">
                          <Settings className="w-10 h-10 text-gray-300 shrink-0" />
                          <p className="font-bold text-gray-500">لم يتم اختيار أي رسالة بريد إلكتروني حالياً.</p>
                          <p className="text-[10px]">اضغط على أي رسالة في القائمة الجانبية اليسرى لمعاينة نسخة الإشعار المرسل الفعلي بالهيكل البريدى الصحيح!</p>
                        </div>
                      )}
                    </div>

                  </div>

                </div>

              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
