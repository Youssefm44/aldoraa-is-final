# 📚 Al-Dorra Bookstore | مكتبة دار الدرة الدولية للنشر والتوزيع
> **الموزع المعتمد لجميع مؤلفات فضيلة الشيخ محمد بن صالح العثيمين بجمهورية مصر العربية.**

English description, installation guide, and full project structure are detailed below.

---

## 📖 حول المشروع (About The Project)

بوابة إلكترونية متكاملة لـ **شركة الدرة الدولية للطباعة والتوزيع والنشر** بمصر، تهدف لتقديم وعرض مؤلفات ومجلدات فضيلة العلامة الشيخ محمد بن صالح العثيمين رحمه الله بطرق عرض ذكية وفهرسة مرنة. تشتمل المنصة على واجهة مستخدم فائقة الاستجابة وعصرية لتصفح الكتب، إضافةً إلى نظام مبيعات متكامل ولوحة تحكم شاملة تناسب احتياجات الإدارة والمبيعات.

An interactive digital storefront and sales management system for **Al-Dorra International Publishing & Distribution**, the official certified distributor for the complete works of **Sheikh Muhammad bin Salih al-Uthaymeen** in the Arab Republic of Egypt.

---

## ✨ المميزات الرئيسية (Key Features)

### 🛒 واجهة المتجر والكتب والمجلدات (Interactive Storefront)
*   **تصميم متميز**: تصفح مريح للكتب والمجلدات معزز بتصنيفات دقيقة وهوية بصرية راقية للدار.
*   **بوابة الشراء الذكية (Order Modal)**: نافذة لإرسال طلبات الشراء تلقائياً وتحديد الفواتير والكميات المطلوبة بدقة عالية.
*   **محرك بحث فوري**: تصفية ذكية وسريعة للعنوانين والأقسام لتسهيل البحث والإبراز.

### 🛡️ لوحة التحكم والإدارة (CMS Admin Dashboard)
*   **إدارة المبيعات والكتب**: إمكانية إضافة كتب جديدة، تعديل الكتب الحالية، وإدارة الأقسام والتصنيفات بحرية.
*   **إدارة حسابات الإدارة المتعددة (Multi-Admin Credentials)**:
    *   إنشاء وإلغاء صلاحية حسابات إدارة متعددة حسب الطلب.
    *   نظام حماية من غلق الحسابات (حماية الحساب الوحيد الرئيسي).
    *   **تشفير وعرض آمن لكلمات المرور**: إخفاء كلمات المرور بداخل واجهة التحكم وعرضها بشكل آمن بلمسة زر لمنع الحضور من رؤية كلمات المرور.
*   **متابع الطلبات الذكي (Orders Manager)**: معالجة حالة الطلبات (Pending ➔ Confirmed ➔ Completed).
*   **محاكي البريد الإلكتروني الذكي (Gmail Simulator)**: نظام تفاعلي يستقبل نسخاً مشفرة لكافة عمليات المبيعات الصادرة لحظياً لاختبار وسير العمل باحترافية.

---

## 🛠️ التقنيات المستخدمة (Tech Stack)

*   **Frontend**: React (v18+) with TypeScript
*   **Build Utility**: Vite
*   **Styling**: Tailwind CSS (Utility-first interactive setup)
*   **Icons**: Lucide React
*   **State Management**: Zustand (Offline & Hybrid Persistence)
*   **Animations**: Motion (`motion/react`)

---

## ⚡ خطوت البدء والتشغيل محلياً (How to Run Locally)

### المتطلبات المسبقة (Prerequisites)
تأكد من تنصيب بيئة العمل **Node.js** (إصدار 18 أو أحدث) على جهازك الشخصي.

### 1️⃣ استنساخ المستودع (Clone the Repository)
```bash
git clone https://github.com/your-username/al-dorra-bookstore.git
cd al-dorra-bookstore
```

### 2️⃣ تثبيت الحزم والمكونات (Install Dependencies)
```bash
npm install
```

### 3️⃣ التشغيل في بيئة التطوير (Run Development Server)
```bash
npm run dev
```
سيتم رفع المنصة على الرابط المحلي: [http://localhost:3000](http://localhost:3000)

### 4️⃣ بناء نسخة الإنتاج والمبيعات (Build For Production)
```bash
npm run build
```

---

## 🔒 حماية أمن البيانات والمعلومات (Security Parameters)
*   تم حجب كلمات مرور المشرفين وعرضها بآلية مشفرة بداخل الإعدادات لمنع تسرب البيانات أثناء العرض التقديمي.
*   تم تهيئة فلاتر المبيعات والتبرعات والبريد المعتمد للقسم التجاري لتصل كافة المراسلات لبريد المبيعات الرسمي لـ دار الدرة الدولية.

---

## 🤝 المساهمة بالمشروع (Contribution Guide)
نرحب بمساهماتكم في تحسين البوابة وتطوير الفهارس الفنية الخاصة بالدار:
1. قم بإنشاء نسخه Fork للمستودع.
2. قم بإنشاء فرع جديد للتعديل: `git checkout -b feature/NewFeature`.
3. احفظ تقدم عملك: `git commit -m 'Add beautiful feature'`.
4. ادفع التعديلات للفرع: `git push origin feature/NewFeature`.
5. افتح طلب دمج جديد (Pull Request).
