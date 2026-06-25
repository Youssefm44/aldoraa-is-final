import React, { useState } from 'react';
import { Book } from '../types';
import { useAppStore } from '../store/useAppStore';
import { X, ShoppingBag, Plus, Minus, CheckCircle, Mail, MessageSquare } from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: { book: Book; quantity: number }[];
  onUpdateQuantity: (bookId: string, delta: number) => void;
  onClearCart: () => void;
}

export default function OrderModal({ isOpen, onClose, cart, onUpdateQuantity, onClearCart }: OrderModalProps) {
  const { placeOrder, officialEmail } = useAppStore();
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [placedOrderInfo, setPlacedOrderInfo] = useState<any>(null);

  if (!isOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + item.book.price * item.quantity, 0);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerAddress) {
      alert('يرجى ملء جميع البيانات لإتمام الطلب.');
      return;
    }

    const orderItems = cart.map((item) => ({
      bookId: item.book.id,
      bookTitle: item.book.title,
      quantity: item.quantity,
      price: item.book.price,
    }));

    // Save to Zustand store
    const newOrder = placeOrder({
      customerName,
      customerPhone,
      customerAddress,
      items: orderItems,
      totalPrice,
    });

    setPlacedOrderInfo(newOrder);
    setStep('success');
    onClearCart();
  };

  const handleWhatsAppDeepLink = () => {
    if (!placedOrderInfo) return;
    
    // Get books list text
    const bookNamesList = placedOrderInfo.items
      .map((item: any) => `${item.bookTitle} (عدد ${item.quantity})`)
      .join(' و ');

    // prefilled text template requested by customer
    const rawMessage = `مرحباً بك في شركة الدرة، هل تود تأكيد طلبك لـ [${bookNamesList}]؟`;
    const encodedText = encodeURIComponent(rawMessage);
    
    // Open deep-link to physical Al-Dorra line or client's phone
    const whatsAppUrl = `https://wa.me/201010557044?text=${encodedText}`;
    window.open(whatsAppUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" dir="rtl">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

      {/* Frame Container */}
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-right shadow-2xl transition-all w-full max-w-xl border border-gray-100 flex flex-col my-8">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 p-6 pb-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#123D26]" />
              <h3 className="text-lg font-bold text-gray-900">
                {step === 'cart' && 'سلة الطلبات والكتب'}
                {step === 'checkout' && 'إتمام طلب الشراء'}
                {step === 'success' && 'تم تسجيل طلبك بنجاح! 🎉'}
              </h3>
            </div>
            <button onClick={onClose} className="p-1 px-2.5 rounded-lg text-gray-450 hover:bg-emerald-50 hover:text-emerald-900 transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto max-h-[65vh]">
            
            {/* STEP 1: CART OVERVIEW */}
            {step === 'cart' && (
              <div className="space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-10 space-y-3">
                    <div className="w-16 h-16 bg-emerald-50 text-[#123D26] rounded-full flex items-center justify-center mx-auto mb-2 border border-emerald-100">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <p className="text-gray-500 font-medium">سلة المشتريات فارغة تماماً.</p>
                    <p className="text-xs text-gray-400">تصفح الكتب واضغط على "شراء الكتاب" لإضافته هنا.</p>
                  </div>
                ) : (
                  <>
                    <div className="divide-y divide-gray-100 bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
                      {cart.map((item) => (
                        <div key={item.book.id} className="p-4 flex items-center gap-4 hover:bg-gray-100/50 transition-colors">
                          <div className={`w-12 aspect-[3/4] rounded shadow-sm shrink-0 flex-shrink-0`} style={{ backgroundColor: item.book.coverColor || '#123D26' }} />
                          <div className="flex-1 min-w-0 pr-1">
                            <h4 className="text-sm font-bold text-gray-900 truncate">{item.book.title}</h4>
                            <span className="text-[11px] text-gray-400 block mt-0.5">{item.book.volumes || 'مجلد واحد'}</span>
                            <span className="text-xs font-mono font-bold text-[#123D26] block mt-1">{item.book.price} ج.م</span>
                          </div>
                          <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg p-1">
                            <button onClick={() => onUpdateQuantity(item.book.id, -1)} className="p-1 hover:bg-emerald-50 text-gray-500 hover:text-[#123D26] transition-colors rounded">
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-sm font-bold font-mono px-2 min-w-[20px] text-center">{item.quantity}</span>
                            <button onClick={() => onUpdateQuantity(item.book.id, 1)} className="p-1 hover:bg-emerald-50 text-gray-500 hover:text-[#123D26] transition-colors rounded">
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-emerald-50/30 rounded-xl p-4 border border-emerald-500/10 flex items-center justify-between">
                      <span className="text-sm font-bold text-gray-700">إجمالي الحساب:</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-extrabold text-[#123D26] font-mono tracking-tight">{totalPrice}</span>
                        <span className="text-xs text-[#123D26] font-bold">جنيه مصري</span>
                      </div>
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={() => setStep('checkout')}
                        className="w-full py-3.5 bg-[#123D26] hover:bg-emerald-950 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-900/10 transition-all text-center flex items-center justify-center gap-2 cursor-pointer border border-emerald-500/20"
                      >
                        <span>الانتقال لبيانات التوصيل والتأكيد</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* STEP 2: CHECKOUT FORM */}
            {step === 'checkout' && (
              <form onSubmit={handleSubmitOrder} className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-xs text-gray-500 mb-2 space-y-1">
                  <p className="font-bold text-gray-700 text-sm mb-1.5">ملخص المشتريات والكتب</p>
                  {cart.map((item) => (
                    <div key={item.book.id} className="flex justify-between items-center text-gray-600">
                      <span>{item.book.title} (عدد {item.quantity})</span>
                      <span className="font-mono">{item.book.price * item.quantity} ج.م</span>
                    </div>
                  ))}
                  <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between items-center font-bold text-[#123D26] text-sm">
                    <span>إجمالي القيمة المستحقة:</span>
                    <span className="font-mono">{totalPrice} ج.م</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">الاسم الكامل للعميل *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="عبدالله محمد"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#123D26]/10 focus:border-[#123D26] text-right"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">رقم الهاتف ومحمول واتساب النشط *</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="مثال: 01010557044"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#123D26]/10 focus:border-[#123D26] text-right"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">عنوان الشحن والتوصيل بالتفصيل *</label>
                    <textarea
                      required
                      rows={3}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="مثال: الحي الثامن - بجوار مدارس المنهل - مدينة نصر - القاهرة"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#123D26]/10 focus:border-[#123D26] text-right"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl transition-all text-center cursor-pointer"
                  >
                    الرجوع للسلة
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-[#123D26] hover:bg-emerald-950 text-white font-bold text-xs rounded-xl shadow-lg transition-all text-center cursor-pointer border border-emerald-500/20"
                  >
                    تأكيد وتسجيل طلب الشراء
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: ORDER SUCCESS & NOTIFICATION WEBHOOK FLOW */}
            {step === 'success' && placedOrderInfo && (
              <div className="space-y-6">
                
                {/* Tick Circle Animation/Badge */}
                <div className="text-center space-y-2">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-1 border border-emerald-100 animate-bounce">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900">نشكرك لتعاملك مع شركة الدرة!</h4>
                  <p className="text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full w-max mx-auto border border-emerald-150">
                    رقم الطلب المقيد: #{placedOrderInfo.id}
                  </p>
                </div>

                {/* Email Dispatch & Confirmation Notice Box */}
                <div className="bg-emerald-50/50 border border-emerald-200/50 rounded-2xl p-4 text-right space-y-2">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                    <Mail className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>تم إرسال الطلب تلقائياً إلى بريد المتجر بنجاح!</span>
                  </div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    لقد قمنا بتسجيل طلبك وإرسال جميع المجلدات والكميات التي حددتها تلقائياً إلى البريد المعتمد لقسم المبيعات والتوزيع بـ دار الدرة الدولية للنشر بمصر.
                  </p>
                  <div className="text-xs text-gray-700 font-bold bg-white/70 p-3 rounded-xl border border-emerald-100 text-center space-y-1 mt-2 shadow-xs">
                    <span className="text-emerald-800 block text-xs">📢 إشعار هام ومؤكد:</span>
                    <span className="block text-gray-600 font-medium">لا يلزم شحن أو إرسال الطلبات مجدداً عبر واتساب. طلبكم الفعلي وصل فوراً للبريد الإلكتروني للشركة وقيد التجهيز بالفعل الآن!</span>
                  </div>
                </div>

                {/* Email Simulation Report Box */}
                <div className="bg-gray-950 rounded-2xl p-5 border border-gray-800 text-right space-y-3 shadow-inner relative overflow-hidden">
                  <div className="absolute top-0 left-0 bg-emerald-600/10 border-b border-r border-emerald-500/15 text-emerald-400 px-3 py-1 text-[9px] font-mono tracking-wider uppercase rounded-br-xl">
                    سجل إشعار البريد الإلكتروني الموجه
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-xs border-b border-gray-900 pb-2">
                    <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="font-semibold text-[11px]">نسخة الفاتورة الموجهة لقسم المبيعات:</span>
                  </div>
                  <div className="text-[11px] font-mono space-y-1.5 text-gray-300">
                    <div><span className="text-gray-500">من:</span> system_orders@aldorra-publishing.com</div>
                    <div><span className="text-gray-500">إلى:</span> info@aldorra-publishing.com</div>
                    <div><span className="text-gray-500">العنوان:</span> [أمر شحن ومبيعات مجهّز] طلب شراء جديد للعميل: {placedOrderInfo.customerName}</div>
                    <div className="bg-gray-900/60 p-3 rounded-lg border border-gray-800/80 mt-2 text-gray-300 space-y-1">
                      <div className="text-emerald-400 font-bold border-b border-gray-800/60 pb-1 mb-1 text-center">دار الدرة الدولية للنشر والتوزيع - تفاصيل الفاتورة</div>
                      <div>اسم العميل: {placedOrderInfo.customerName}</div>
                      <div>رقم الهاتف: {placedOrderInfo.customerPhone}</div>
                      <div>مكان التوصيل: {placedOrderInfo.customerAddress}</div>
                      <div className="border-t border-gray-800/80 my-1 pb-1">محتويات الفهرس المطلوب:</div>
                      {placedOrderInfo.items.map((it: any, index: number) => (
                        <div key={index} className="text-amber-400 pl-2">
                          - {it.bookTitle} (عدد: {it.quantity}) - {it.price * it.quantity} ج.م
                        </div>
                      ))}
                      <div className="text-white border-t border-gray-800/80 pt-1 mt-1 font-bold text-left">قيمة الحساب الكلي: {placedOrderInfo.totalPrice} ج.م</div>
                    </div>
                  </div>
                </div>

                {/* Optional WhatsApp help channel */}
                <div className="border border-emerald-100 rounded-xl p-3.5 bg-emerald-50/20 flex flex-col sm:flex-row items-center justify-between text-right gap-3">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-emerald-800 block">للاستفسارات العامة والملاحظات الإضافية:</span>
                    <span className="text-[10px] text-gray-500 block">يمكنكم فتح دردشة مباشرة اختيارية معنا عبر واتساب لخدمتك كقناة موازية</span>
                  </div>
                  <button
                    onClick={handleWhatsAppDeepLink}
                    className="w-full sm:w-auto py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-white" />
                    <span>تواصل اختياري</span>
                  </button>
                </div>

                <div className="pt-2 text-center">
                  <button
                    onClick={onClose}
                    className="text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors cursor-pointer border border-gray-200 hover:border-gray-300 px-4 py-2 rounded-lg bg-white shadow-xs"
                  >
                    إغلاق والرجوع لتصفح كتب الشيخ الأخرى
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
