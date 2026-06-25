import React from 'react';
import { MapPin, Phone, MessageSquare, ShieldAlert, Award, Star } from 'lucide-react';

interface FooterProps {
  onAdminToggle: () => void;
}

export default function Footer({ onAdminToggle }: FooterProps) {
  return (
    <footer className="bg-gray-950 text-gray-300 mt-20 border-t-4 border-[#123D26]" id="main-footer" dir="rtl">
      {/* Top Identity banner */}
      <div className="bg-[#123D26] py-6 text-white px-4 border-b border-emerald-500/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-right">
          <div className="flex items-center gap-3">
            <div className="bg-white/5 p-2 rounded-lg border border-emerald-500/10">
              <Award className="w-7 h-7 text-emerald-300" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm md:text-base">الموزع المعتمد والحصري بجمهورية مصر العربية</h4>
              <p className="text-xs text-emerald-100 font-light mt-0.5">لجميع مؤلفات فضيلة الشيخ العلامة محمد بن صالح العثيمين رحمه الله تعالى</p>
            </div>
          </div>
          <a
            href="https://wa.me/201010557044"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#15462C] text-white hover:bg-emerald-950 transition-colors px-6 py-2.5 rounded-xl font-bold text-xs shadow-md border border-emerald-500/20 cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
            <span>طلب فوري مباشر عبر واتساب</span>
          </a>
        </div>
      </div>

      {/* Main footer contents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Main Info */}
          <div className="md:col-span-6 flex flex-col justify-start space-y-4">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <span className="text-emerald-500">شركة الدرة الدولية</span>
              <span className="text-[11px] font-medium text-gray-400">للطباعة والنشر والتوزيع</span>
            </h3>
            <p className="text-xs leading-relaxed text-gray-400">
              شركة الدرة الدولية للطباعة والتوزيع هي الموزع المعتمد والحصري لجميع مؤلفات مؤسسة الشيخ محمد بن صالح العثيمين الخيرية بجمهورية مصر العربية. نوفر لطلاب العلم والباحثين الطبعات المعتمدة والمحققة بأفضل الأسعار الرسمية.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-emerald-450 bg-emerald-500/5 border border-emerald-500/10 px-3 py-1.5 rounded-lg w-max">
              <Star className="w-3.5 h-3.5 fill-emerald-500 text-emerald-400" />
              <span>إجمالي منشورات فضيلة الشيخ مصنفة طبقاً للفهارس الرسمية 2026</span>
            </div>
          </div>

          {/* Quick Contact & Address */}
          <div className="md:col-span-6 flex flex-col justify-start space-y-4">
            <h4 className="text-xs font-bold text-white border-r-2 border-emerald-600 pr-2 pb-0.5">معلومات الاتصال والموقع</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="block text-white mb-0.5">العنوان:</strong>
                  <span className="text-gray-400">135 ش مصطفى النحاس - الحي الثامن - مدينة نصر - القاهرة (بجوار مدارس المنهل).</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="block text-white mb-0.5">موبايل / واتساب المبيعات:</strong>
                    <a href="https://wa.me/201010557044" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-emerald-400 transition-colors font-semibold">01010557044</a>
                  </div>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright and admin shortcut */}
        <div className="border-t border-gray-900 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-gray-500 text-center sm:text-right">
          <p>© {new Date().getFullYear()} شركة الدرة الدولية للطباعة والتوزيع. جميع الحقوق محفوظة لموقع الشيخ العثيمين.</p>
          <div className="flex items-center gap-3">
            <button
              onClick={onAdminToggle}
              className="hover:text-emerald-400 flex items-center gap-1.5 transition-colors font-medium bg-gray-900 px-3 py-1.5 rounded-lg border border-gray-800"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-emerald-600" />
              <span>تسجيل دخول المسؤولين (CMS)</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
