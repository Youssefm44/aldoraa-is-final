import { create } from 'zustand';
import { Book, Category, Order, AdminCredential } from '../types';

interface AppState {
  categories: Category[];
  books: Book[];
  orders: Order[];
  selectedCategoryId: string | null;
  searchQuery: string;
  isAdminLoggedIn: boolean;
  officialEmail: string;
  adminCredentials: AdminCredential[];
  addCategory: (name: string) => void;
  deleteCategory: (id: string) => void;
  addBook: (book: Omit<Book, 'id'>) => void;
  editBook: (book: Book) => void;
  deleteBook: (id: string) => void;
  setSelectedCategoryId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  setAdminLoggedIn: (loggedIn: boolean) => void;
  setOfficialEmail: (email: string) => void;
  placeOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => Order;
  deleteOrder: (id: string) => void;
  updateOrderStatus: (id: string, status: 'pending' | 'confirmed' | 'completed') => void;
  addAdminCredential: (cred: AdminCredential) => void;
  deleteAdminCredential: (email: string) => void;
}

const initialCategories: Category[] = [
  { id: 'cat-1', name: 'التفسير وعلوم القرآن', slug: 'quran-interpretation' },
  { id: 'cat-2', name: 'الفقه وأصوله وقواعده', slug: 'fiqh-principles' },
  { id: 'cat-3', name: 'الحديث ومصطلحه', slug: 'hadith-terminology' },
  { id: 'cat-4', name: 'علوم اللغة', slug: 'arabic-linguistics' },
  { id: 'cat-5', name: 'العقيدة', slug: 'islamic-creed' },
  { id: 'cat-6', name: 'الفتاوى واللقاءات', slug: 'fatwas-meetings' },
  { id: 'cat-7', name: 'آداب طالب العلم وموضوعات عامة', slug: 'etiquettes-general' },
];

const initialBooks: Book[] = [
  // 1. التفسير وعلوم القرآن
  {
    id: 'book-q-1',
    title: 'تفسير سورة الفاتحة',
    category_id: 'cat-1',
    price: 85,
    volumes: 'مجلد واحد',
    coverColor: '#123D26', // Deep Islamic Green
    description: 'تفسير دقيق يبين الكلمات والعظات في سورة الفاتحة لفضيلة الشيخ محمد بن صالح العثيمين.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-q-2',
    title: 'تفسير سورة الفاتحة والبقرة',
    category_id: 'cat-1',
    price: 1120,
    volumes: 'مجلدان',
    coverColor: '#1A3620',
    description: 'شرح وتفسير سورة البقرة في مجلدين فاخرين، يستخرج الأحكام والفوائد العقدية والفقهية واللغوية.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-q-3',
    title: 'تفسير سورة آل عمران',
    category_id: 'cat-1',
    price: 700,
    volumes: 'مجلدان',
    coverColor: '#1F3F2F',
    description: 'تفسير هذه السورة العظيمة بأسلوب الشيخ السلس والسهل الممتنع مع الفوائد واللطائف العلمية.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-q-4',
    title: 'تفسير سورة النساء',
    category_id: 'cat-1',
    price: 700,
    volumes: 'مجلدان',
    coverColor: '#0F2D1D',
    description: 'تفسير مأثور ومسائل الأحكام الفقهية المتعلقة بالنساء والأسرة الواردة في السورة الكريمة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-q-5',
    title: 'تفسير سورة المائدة',
    category_id: 'cat-1',
    price: 670,
    volumes: 'مجلدان',
    coverColor: '#1A3821',
    description: 'شرح وتفسير ما يتعلق بآفاق التشريعات والأحكام والعهود والمواثيق في سورة المائدة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-q-6',
    title: 'تفسير سورة الأنعام',
    category_id: 'cat-1',
    price: 280,
    volumes: 'مجلد واحد',
    coverColor: '#1A3C22',
    description: 'تفسير سورة التوحيد الكبرى واستخلاص البراهين العقلية والدلائل الكونية الواردة فيها.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-q-7',
    title: 'تفسير سورة الأعراف',
    category_id: 'cat-1',
    price: 210,
    volumes: 'مجلد واحد',
    coverColor: '#1C311F',
    description: 'عرض بديع لقصص الأنبياء وسنن الله في الأمم وتفسير آيات الأعراف بأسلوب مبسط وموثق.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-q-8',
    title: 'تفسير سورة الكهف',
    category_id: 'cat-1',
    price: 360,
    volumes: 'مجلد واحد',
    coverColor: '#13351C',
    description: 'تفسير سورة الكهف بقصصها الأربع المنهجية الموجهة لطالب العلم والمسلم المعاصر.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-q-9',
    title: 'تفسير سورة يس',
    category_id: 'cat-1',
    price: 280,
    volumes: 'مجلد واحد',
    coverColor: '#133822',
    description: 'شرح مأثور وبلاغي يعنى بمقاصد سورة يس وبراهين البعث والنشور لفضيلة الشيخ العثيمين.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-q-10',
    title: 'تفسير سورة النور',
    category_id: 'cat-1',
    price: 350,
    volumes: 'مجلد واحد',
    coverColor: '#0E2E1A',
    description: 'تفصيل أحكام سورة النور فيما يخص الآداب المنزلية والتربية الإيمانية العميقة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-q-11',
    title: 'تفسير جزء عمَّ',
    category_id: 'cat-1',
    price: 378,
    volumes: 'مجلد واحد',
    coverColor: '#1D3B24',
    description: 'أشهر تفاسير الشيخ وأكثرها طلباً، بأسلوب تربوي متميز مناسب للناشئة وطلاب العلم.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-q-12',
    title: 'تفسير سورة الحجرات إلى الحديد',
    category_id: 'cat-1',
    price: 420,
    volumes: 'مجلد واحد',
    coverColor: '#2B4A30',
    description: 'يضم سور الأدب والأخلاق وسور المسبحات والحديد، بفوائد فذة وحكم بالغة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },

  // 2. الفقه وأصوله وقواعده
  {
    id: 'book-f-1',
    title: 'الشرح الممتع على زاد المستقنع',
    category_id: 'cat-2',
    price: 4900,
    volumes: '15 مجلداً',
    coverColor: '#4A121A', // Deep Red/Burgundy for Fiqh
    description: 'العمدة الكبرى والشرح الفقهي الأشهر والموسوعي الذي يبسط فقه الإمام أحمد والراجح بالدليل.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-2',
    title: 'التعليق على الكافي في فقه الإمام أحمد',
    category_id: 'cat-2',
    price: 3220,
    volumes: '8 مجلدات',
    coverColor: '#5C1721',
    description: 'من نفائس تعليقات الشيخ الفقهية المنهجية على كتاب الكافي لابن قدامة المقدسي.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-3',
    title: 'الدروس المستفادة من المحاضرات الجامعية',
    category_id: 'cat-2',
    price: 1400,
    volumes: '4 مجلدات',
    coverColor: '#3A0E14',
    description: 'مجموعة تقارير ودروس جامعية منهجية تمس نوازل العبادات والمعاملات الفقهية الحية.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-4',
    title: 'فقه العبادات',
    category_id: 'cat-2',
    price: 350,
    volumes: 'مجلد واحد',
    coverColor: '#4D1A1F',
    description: 'يجمع مباحث الصلاة والزكاة والصوم والحج بطريقة السؤال والجواب لتيسير الفهم للعامة والطلاب.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-5',
    title: 'الأصول من علم الأصول',
    category_id: 'cat-2',
    price: 84,
    volumes: 'مجلد جيب',
    coverColor: '#7A1A22',
    description: 'متن وجيز متميز في أصول الفقه، يدرس في المعاهد والجامعات الإسلامية لدقته وجودة صياغته.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-6',
    title: 'شرح الأصول من علم الأصول',
    category_id: 'cat-2',
    price: 518,
    volumes: 'مجلد واحد كبير',
    coverColor: '#63181E',
    description: 'شرح وافٍ وبديع من المؤلف نفسه لمتن الأصول من علم الأصول يفكك العبارات ويضرب الأمثلة التطبيقية.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-7',
    title: 'تسهيل الفرائض',
    category_id: 'cat-2',
    price: 56,
    volumes: 'كتيب غلاف',
    coverColor: '#3F1015',
    description: 'شرح علم المواريث والتركات بأسلوب رياضي وجداول توضيحية تسهل ممتنع الفرائض.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-8',
    title: 'تلخيص فقه الفرائض',
    category_id: 'cat-2',
    price: 42,
    volumes: 'كتيب غلاف',
    coverColor: '#53101C',
    description: 'زبدة وخلاصة مسائل الميراث وحساب السهام والعصبات وشروط الورثة بشكل موجز.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-9',
    title: 'رسالة في سجود السهو',
    category_id: 'cat-2',
    price: 25,
    volumes: 'رسالة جيب',
    coverColor: '#6B1B22',
    description: 'يجيب بالتفصيل عن حالات السهو بالزيادة أو النقص أو الشك في الصلاة بوضوح شديد.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-10',
    title: 'صفة الصلاة',
    category_id: 'cat-2',
    price: 28,
    volumes: 'رسالة جيب',
    coverColor: '#522026',
    description: 'كيفية صلاة النبي صلى الله عليه وسلم من التكبير إلى التسليم مبيناً الأركان والواجبات والسنن.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-11',
    title: 'رسالة الحجاب',
    category_id: 'cat-2',
    price: 56,
    volumes: 'كتيب',
    coverColor: '#491B1F',
    description: 'رسالة علمية رصينة تبين أدلة فرض الحجاب والنقاب من الكتاب والسنة وأقوال السلف الصالح.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-12',
    title: 'مجموعة أسئلة تهم الأسرة المسلمة',
    category_id: 'cat-2',
    price: 42,
    volumes: 'كتيب',
    coverColor: '#5A171D',
    description: 'توجيهات وأسئلة في شؤون الزواج والطلاق وتربية الأولاد وحقوق الزوجين.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-13',
    title: 'شرح منظومة القواعد والأصول الفقهية',
    category_id: 'cat-2',
    price: 350,
    volumes: 'مجلد واحد',
    coverColor: '#5E1B23',
    description: 'شرح للمنظومة التي صاغها الشيخ نفسه لربط الفروع الفقهية بالقواعد الكلية تقعيداً وتأصيلاً.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-f-14',
    title: 'الخلاف بين العلماء أسبابه وموقفنا منه',
    category_id: 'cat-2',
    price: 55,
    volumes: 'كتيب',
    coverColor: '#4B1A20',
    description: 'منهجية ذهبية تبين عذر الأئمة في الاختلاف السائغ وأخلاقيات التعامل معه وحرمة علمائنا.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },

  // 3. الحديث ومصطلحه
  {
    id: 'book-h-1',
    title: 'التعليق على صحيح البخاري',
    category_id: 'cat-3',
    price: 6400,
    volumes: '16 مجلداً',
    coverColor: '#0E2442', // Deep Royal Blue for Hadith
    description: 'أضخم تعليقات الشيخ الحديثية الشارحة لصحيح الإمام البخاري بتقريرات عقدية ومنهجية فريدة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-h-2',
    title: 'التعليق على صحيح مسلم',
    category_id: 'cat-3',
    price: 4130,
    volumes: '10 مجلدات',
    coverColor: '#172B4B',
    description: 'شرح علمي وتحقيق للفوائد الحديثية والأصولية والفقهية المستخرجة من صحيح الإمام أول المسلمين.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-h-3',
    title: 'التعليق على المنتقى من أخبار المصطفى',
    category_id: 'cat-3',
    price: 2450,
    volumes: '5 مجلدات',
    coverColor: '#10223D',
    description: 'شرح نفيس لأحاديث الأحكام بتقريرات تجمع حديث المصطفى وفتاوى الأئمة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-h-4',
    title: 'فتح ذي الجلال والإكرام بشرح بلوغ المرام',
    category_id: 'cat-3',
    price: 5300,
    volumes: '15 مجلداً',
    coverColor: '#102A4F',
    description: 'من أوسع شروح بلوغ المرام العبقة بالأحكام الحديثية والفقهية والتربوية واللغوية.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-h-5',
    title: 'الشرح المختصر على بلوغ المرام',
    category_id: 'cat-3',
    price: 1500,
    volumes: '3 مجلدات',
    coverColor: '#12305B',
    description: 'الشرح الوسط والمناسب لسرعة التحصيل لطلاب المعاهد الشرعية في شرح أحاديث الأحكام.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-h-6',
    title: 'تنبيه الأفهام بشرح عمدة الأحكام',
    category_id: 'cat-3',
    price: 2400,
    volumes: 'مجلد واحد كبير',
    coverColor: '#1B3150',
    description: 'شرح بديع لأحاديث عمدة الأحكام، يحرر المعاني ويعين المستخرج للأحكام من متفق عليه.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-h-7',
    title: 'شرح رياض الصالحين',
    category_id: 'cat-3',
    price: 1000,
    volumes: 'مجلدات مجمعة',
    coverColor: '#192C45',
    description: 'أفضل شرح معاصر لرياض الصالحين ليربي النفس ويوجه المسلم بأعذب الكلمات الوعظية والفقهية.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-h-8',
    title: 'شرح مشكاة المصابيح',
    category_id: 'cat-3',
    price: 2400,
    volumes: 'مجلدات فاخرة',
    coverColor: '#14253B',
    description: 'تعليق متميز للشيخ على أحاديث المصابيح تفقّهاً وسنداً وأحكاماً بأسلوبه المنهجي الفريد.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-h-9',
    title: 'شرح حديث جبريل عليه السلام',
    category_id: 'cat-3',
    price: 80,
    volumes: 'مجلد واحد',
    coverColor: '#263D5C',
    description: 'تأصيل وتفصيل لمراتب الدين الثلاث: الإسلام والإيمان والإحسان، مقتبساً من حديث أم السنة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-h-10',
    title: 'مصطلح الحديث',
    category_id: 'cat-3',
    price: 95,
    volumes: 'مجلد واحد',
    coverColor: '#1E324A',
    description: 'منهج دراسي ميسر في قواعد رواية الحديث ودراية النصوص والجرح والتعديل مخصص لطلاب العلم.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-h-11',
    title: 'شرح المنظومة البيقونية في مصطلح الحديث',
    category_id: 'cat-3',
    price: 235,
    volumes: 'مجلد واحد',
    coverColor: '#17273A',
    description: 'توضيح سلس يخدم تبيين أنواع الحديث مثل الصحيح والحسن والضعيف والمواتر والمدرج وغيرها.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },

  // 4. علوم اللغة
  {
    id: 'book-l-1',
    title: 'شرح ألفية ابن مالك',
    category_id: 'cat-4',
    price: 1540,
    volumes: '3 مجلدات',
    coverColor: '#532C0D', // Earthy Brown/Amber for Linguistics
    description: 'شرح الشيخ الممتع والجامع لأبيات الألفية كاملة النحو والصرف وتطبيقات تذلل النحو العربي.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-l-2',
    title: 'شرح الآجرومية',
    category_id: 'cat-4',
    price: 420,
    volumes: 'مجلد واحد',
    coverColor: '#6B4219',
    description: 'الشرح المعين والمبسط لكل تالٍ للنحو، يبدأ من تقسيمات الكلام وعلامات الإعراب للتأصيل.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-l-3',
    title: 'شرح نظم قواعد الإعراب',
    category_id: 'cat-4',
    price: 280,
    volumes: 'مجلد واحد',
    coverColor: '#4A270A',
    description: 'شرح على منظومة قواعد الإعراب يذلل المرفوعات والمنصوبات لطلاب اللسان العربي الشريف.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-l-4',
    title: 'شرح البلاغة من كتاب قواعد اللغة العربية',
    category_id: 'cat-4',
    price: 210,
    volumes: 'مجلد واحد',
    coverColor: '#5B3714',
    description: 'مباحث البيان والمعاني والبديع ببيان وضرب أمثلة تفهم لطالب الأدب والقرآن.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-l-5',
    title: 'مختصر مغني اللبيب',
    category_id: 'cat-4',
    price: 350,
    volumes: 'مجلد واحد',
    coverColor: '#462306',
    description: 'اختصار الشيخ لكتاب ابن هشام الشهير لتقريب معاني الحروف والمسائل الإعرابية الدقيقة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },

  // 5. العقيدة
  {
    id: 'book-c-1',
    title: 'شرح العقيدة الواسطية',
    category_id: 'cat-5',
    price: 420,
    volumes: 'مجلد واحد',
    coverColor: '#363412', // Warm Olive for Creed
    description: 'أفضل الشروح المعاصرة لرسالة شيخ الإسلام ابن تيمية في مقرر عقيدة أهل السنة والجماعة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-c-2',
    title: 'القول المفيد على كتاب التوحيد',
    category_id: 'cat-5',
    price: 505,
    volumes: 'مجلد واحد كبير',
    coverColor: '#474419',
    description: 'شرح موسع لكتاب التوحيد لشيخ الإسلام محمد بن عبد الوهاب، يمحو الشرك بالحق والبيان المشرق.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-c-3',
    title: 'شرح الثلاثة الأصول',
    category_id: 'cat-5',
    price: 84,
    volumes: 'مجلد واحد',
    coverColor: '#2F2E0D',
    description: 'تأصيل أصول العبد الثلاث في قبره: معرفة ربه، ودينه، ونبيه محمد صلى الله عليه وسلم.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-c-4',
    title: 'شرح كشف الشبهات',
    category_id: 'cat-5',
    price: 95,
    volumes: 'كتيب غلاف',
    coverColor: '#595627',
    description: 'تفصيل في ردود الشيخ الفذة على الشبه الصارفة للتوحيد بأدلة عقلية ونقلية وافية.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-c-5',
    title: 'عقيدة أهل السنة والجماعة',
    category_id: 'cat-5',
    price: 80,
    volumes: 'كتيب غلاف',
    coverColor: '#413E14',
    description: 'المتن العقدي الصغير المحكم الذي لخص فيه الشيخ عقيدة أهل السنة في الأسماء والصفات والقضاء والقدر والميعاد.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-c-6',
    title: 'شرح العقيدة السفارينية',
    category_id: 'cat-5',
    price: 420,
    volumes: 'مجلد واحد كبير',
    coverColor: '#4E4B17',
    description: 'تفكيك أبيات منظومة السفاريني العقدية الأثرية وبيان الدلائل على أركان الإيمان الستة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-c-7',
    title: 'شرح العقيدة التدمرية',
    category_id: 'cat-5',
    price: 375,
    volumes: 'مجلد واحد',
    coverColor: '#363412',
    description: 'شرح قانون تيمية العقدي في إثبات الصفات وامتناع التعطيل والتمثيل والحلول.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-c-8',
    title: 'تقريب التدمرية',
    category_id: 'cat-5',
    price: 85,
    volumes: 'مجلد صغير',
    coverColor: '#403D1A',
    description: 'تيسير وتسهيل محكم لرسالة التدمرية لتسهل دراستها وتلقين مباحثها للصفات والشرع والقدر.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-c-9',
    title: 'شرح الفتوى الحموية الكبرى',
    category_id: 'cat-5',
    price: 390,
    volumes: 'مجلد واحد',
    coverColor: '#47451D',
    description: 'تقرير بليغ في تفسير كلام السلف في المذهب السلوكي وعقيدة الاستواء والعلوم لرسالة حماة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-c-10',
    title: 'فتح رب البرية بتلخيص الحموية',
    category_id: 'cat-5',
    price: 350,
    volumes: 'مجلد واحد',
    coverColor: '#3D3B18',
    description: 'التبسيط الفقهي والعقدي السهل الذي أعده الشيخ لنصوص رسالة شيخ الإسلام الحموية.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-c-11',
    title: 'القضاء والقدر',
    category_id: 'cat-5',
    price: 40,
    volumes: 'رسالة جيب',
    coverColor: '#2F2D13',
    description: 'رسالة تحرر مراتب القدر الأربعة وعلاقة مشيئة الله وعلم الإرادة بمقادير العباد وتصرفاتهم.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },

  // 6. الفتاوى واللقاءات
  {
    id: 'book-v-1',
    title: 'فتاوى نور على الدرب',
    category_id: 'cat-6',
    price: 5880,
    volumes: '12 مجلداً',
    coverColor: '#172727', // Slate Dark Teal for Fatwas
    description: 'أهم موسوعة تضم فتاوى الشيخ التي أذيعت في البرنامج الإذاعي الشهير "نور على الدرب" مصنفة ومبوّبة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-v-2',
    title: 'فتاوى العقيدة في الشيخ',
    category_id: 'cat-6',
    price: 4900,
    volumes: 'مجلدان',
    coverColor: '#1E3232',
    description: 'فتاوى مركزة عقائدية تجيب عن الأسئلة الحساسة والمعاصرة لحماية جناب التوحيد والسنة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-v-3',
    title: 'اللقاءات الشهرية',
    category_id: 'cat-6',
    price: 1820,
    volumes: '4 مجلدات',
    coverColor: '#142727',
    description: 'اللقاءات الشهرية المفتوحة التي كان يجيب فيها الشيخ عن أسئلة الحاضرين في عنيزة وخارجها.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-v-4',
    title: 'لقاءات الباب المفتوح',
    category_id: 'cat-6',
    price: 4200,
    volumes: '10 مجلدات',
    coverColor: '#203939',
    description: 'اللقاءات الأسبوعية الشهيرة التي تداول فيها الطلاب والجمهور الأسئلة العجيبة وأجابها الشيخ بارتجاج فوري وفهم أصيل.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-v-5',
    title: 'فتاوى الشيخ في الحج والعمرة',
    category_id: 'cat-6',
    price: 700,
    volumes: 'مجلد واحد',
    coverColor: '#1C3131',
    description: 'شامل لكل محظورات الإحرام ومواقيت النسك وأحكام الطواف والسعي ورمي الجمار والهدي.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-v-6',
    title: 'فتاوى الشيخ في الطهارة والصلاة',
    category_id: 'cat-6',
    price: 840,
    volumes: 'مجلد واحد',
    coverColor: '#132424',
    description: 'فتاوى وتوجيهات تمس الأئمة والمصلين في تفاصيل الوضوء والحدث والجنابة والسهو وصلاة الجماعة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-v-7',
    title: 'فتاوى أركان الإسلام',
    category_id: 'cat-6',
    price: 448,
    volumes: 'مجلد واحد سميك',
    coverColor: '#284141',
    description: 'الفتاوى الساطعة والذهبية التي يحتاجها كل مسلم في التوحيد والصلاة والزكاة والصيام وحج بيت الله.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-v-8',
    title: 'فتاوى الهاتف',
    category_id: 'cat-6',
    price: 630,
    volumes: 'مجلد واحد',
    coverColor: '#192C2C',
    description: 'ما ورده الشيخ من اتصالات هاتفية من شتى بقاع الأرض وتحرير رده البديع على المستفسرين.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-v-9',
    title: 'فتاوى على الطريق في مسائل متنوعة',
    category_id: 'cat-6',
    price: 980,
    volumes: 'مجلد واحد',
    coverColor: '#102121',
    description: 'فتاوى قصيرة سريعة في مجالات المعاملات والحياة اليومية لفضيلة العلامة العثيمين.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },

  // 7. آداب طالب العلم وموضوعات عامة
  {
    id: 'book-a-1',
    title: 'كتاب العلم',
    category_id: 'cat-7',
    price: 364,
    volumes: 'مجلد واحد',
    coverColor: '#1B1E21', // Elegant Charcoal Grey for Etiquette/General
    description: 'أفضل مرجع يتحدث عن فضل طلب العلم وشروط تحصيله وآدابه مع المعلم والأقران وعوائق الطلب.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-a-2',
    title: 'شرح حلية طالب العلم',
    category_id: 'cat-7',
    price: 350,
    volumes: 'مجلد واحد',
    coverColor: '#2D3135',
    description: 'شرح ذهبي لمتن الشيخ بكر أبو زيد في آداب طلب العلم وترميم نفسية وسلوكيات طالب الشريعة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-a-3',
    title: 'الصحوة الإسلامية ضوابط وتوجيهات',
    category_id: 'cat-7',
    price: 100,
    volumes: 'كتيب غلاف',
    coverColor: '#1E2022',
    description: 'آراء وتوجيهات سديدة لترشيد حماس الشباب المسلم وربطهم بمنهج علماء الوسطية والسلف الصالح.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-a-4',
    title: 'التعليق على مقدمة المجموع',
    category_id: 'cat-7',
    price: 375,
    volumes: 'مجلد واحد',
    coverColor: '#24282C',
    description: 'تعليق مميز على مقدمة كتاب المجموع للنووي تبرز فقه الطلب وثمرات الأجر للسالكين.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-a-5',
    title: 'مكارم الأخلاق',
    category_id: 'cat-7',
    price: 20,
    volumes: 'رسالة جيب',
    coverColor: '#343A40',
    description: 'رسالة وجيزة وعميقة تحث على البذل والصدق والحفة وحسن الجوار وتطبيق أخلاق خير الأنام.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-a-6',
    title: 'رسالة في الدعوة إلى الله',
    category_id: 'cat-7',
    price: 40,
    volumes: 'كتيب',
    coverColor: '#212529',
    description: 'أصول الدعوة واللين ومخاطبة العوام واستغلال الفرص بالأساليب الحكيمة والمقنعة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-a-7',
    title: 'حقوق دعت إليها الفطرة وقررتها الشريعة',
    category_id: 'cat-7',
    price: 55,
    volumes: 'كتيب غلاف',
    coverColor: '#16191C',
    description: 'يبسط حقوق الوالدين والأولاد والقرابة والجوار وحتى البيئة وحقوق ولاة الأمور وسائر المسلمين.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-a-8',
    title: 'من مشكلات الشباب',
    category_id: 'cat-7',
    price: 45,
    volumes: 'كتيب غلاف',
    coverColor: '#2B2E33',
    description: 'دراسة اجتماعية وتربوية هادفة لحلول مشاكل الشباب مثل الفراغ، والبطالة، والانحراف، والشك العقدى.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-a-9',
    title: 'دور المرأة في إصلاح المجتمع',
    category_id: 'cat-7',
    price: 45,
    volumes: 'كتيب',
    coverColor: '#1C1D1F',
    description: 'توجيه من الشيخ لدور المرأة العظيم في تنشئة الأوطان الصالحة وبيوت التوحيد الفاضلة.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-a-10',
    title: 'ميمية ابن القيم رحمه الله',
    category_id: 'cat-7',
    price: 70,
    volumes: 'كتيب',
    coverColor: '#303438',
    description: 'تعليق للشيخ على قصيدة ميمية ابن القيم في الشوق لحرم الله وبلده الأمين ومثوى الرسول.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
  {
    id: 'book-a-11',
    title: 'رسالة في الأذكار',
    category_id: 'cat-7',
    price: 70,
    volumes: 'كتيب جيب',
    coverColor: '#151719',
    description: 'أذكار الصباح والمساء واليوم والليلة مصفاة من الأحاديث الصحيحة والحسنة لحرز المسلم.',
    author: 'الشيخ محمد بن صالح العثيمين'
  },
];

const loadLocalStorage = <T>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
};

const saveLocalStorage = <T>(key: string, value: T): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(e);
  }
};

const getSafeOfficialEmail = (): string => {
  try {
    const email = localStorage.getItem('aldorra_official_email');
    if (!email) return 'info@aldorra-publishing.com';
    const clean = email.toLowerCase().trim();
    if (
      clean.includes('01227066110') ||
      clean.includes('yyy') ||
      clean.includes('admin@aldorra.com') ||
      clean === ''
    ) {
      localStorage.removeItem('aldorra_official_email');
      return 'info@aldorra-publishing.com';
    }
    return email;
  } catch (e) {
    return 'info@aldorra-publishing.com';
  }
};

export const useAppStore = create<AppState>((set) => ({
  categories: loadLocalStorage('aldorra_categories', initialCategories),
  books: loadLocalStorage('aldorra_books', initialBooks),
  orders: loadLocalStorage('aldorra_orders', []),
  selectedCategoryId: null,
  searchQuery: '',
  isAdminLoggedIn: false,
  officialEmail: getSafeOfficialEmail(),
  adminCredentials: loadLocalStorage('aldorra_admin_credentials', [
    { email: 'admin@aldorra.com', password: 'admin' }
  ]),

  addCategory: (name: string) => {
    const slug = name.toLowerCase().replace(/ /g, '-');
    const newCategory: Category = {
      id: `cat-${Date.now()}`,
      name,
      slug,
    };
    set((state) => {
      const updatedCategories = [...state.categories, newCategory];
      saveLocalStorage('aldorra_categories', updatedCategories);
      return { categories: updatedCategories };
    });
  },

  deleteCategory: (id: string) => {
    set((state) => {
      const updatedCategories = state.categories.filter((cat) => cat.id !== id);
      saveLocalStorage('aldorra_categories', updatedCategories);
      return {
        categories: updatedCategories,
        selectedCategoryId: state.selectedCategoryId === id ? null : state.selectedCategoryId,
      };
    });
  },

  addBook: (bookData: Omit<Book, 'id'>) => {
    const randomColors = ['#123D26', '#4A121A', '#0E2442', '#532C0D', '#363412', '#172727', '#24282C'];
    const randomColor = randomColors[Math.floor(Math.random() * randomColors.length)];

    const newBook: Book = {
      ...bookData,
      id: `book-${Date.now()}`,
      coverColor: bookData.coverColor || randomColor,
      author: bookData.author || 'الشيخ محمد بن صالح العثيمين',
    };
    set((state) => {
      const updatedBooks = [...state.books, newBook];
      saveLocalStorage('aldorra_books', updatedBooks);
      return { books: updatedBooks };
    });
  },

  editBook: (updatedBook: Book) => {
    set((state) => {
      const updatedBooks = state.books.map((book) => (book.id === updatedBook.id ? updatedBook : book));
      saveLocalStorage('aldorra_books', updatedBooks);
      return { books: updatedBooks };
    });
  },

  deleteBook: (id: string) => {
    set((state) => {
      const updatedBooks = state.books.filter((book) => book.id !== id);
      saveLocalStorage('aldorra_books', updatedBooks);
      return { books: updatedBooks };
    });
  },

  setSelectedCategoryId: (id: string | null) => set({ selectedCategoryId: id }),
  setSearchQuery: (query: string) => set({ searchQuery: query }),
  setAdminLoggedIn: (loggedIn: boolean) => set({ isAdminLoggedIn: loggedIn }),
  setOfficialEmail: (email: string) => {
    localStorage.setItem('aldorra_official_email', email);
    set({ officialEmail: email });
  },

  placeOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `${Math.floor(10100 + Math.random() * 89000)}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    set((state) => {
      const updatedOrders = [newOrder, ...state.orders];
      saveLocalStorage('aldorra_orders', updatedOrders);
      return { orders: updatedOrders };
    });
    return newOrder;
  },

  deleteOrder: (id: string) => {
    set((state) => {
      const updatedOrders = state.orders.filter((order) => order.id !== id);
      saveLocalStorage('aldorra_orders', updatedOrders);
      return { orders: updatedOrders };
    });
  },

  updateOrderStatus: (id: string, status: 'pending' | 'confirmed' | 'completed') => {
    set((state) => {
      const updatedOrders = state.orders.map((order) =>
        order.id === id ? { ...order, status } : order
      );
      saveLocalStorage('aldorra_orders', updatedOrders);
      return { orders: updatedOrders };
    });
  },

  addAdminCredential: (cred: AdminCredential) => {
    set((state) => {
      // Avoid duplicate emails
      const filtered = state.adminCredentials.filter(
        (c) => c.email.toLowerCase().trim() !== cred.email.toLowerCase().trim()
      );
      const updated = [...filtered, cred];
      saveLocalStorage('aldorra_admin_credentials', updated);
      return { adminCredentials: updated };
    });
  },

  deleteAdminCredential: (email: string) => {
    set((state) => {
      const updated = state.adminCredentials.filter(
        (c) => c.email.toLowerCase().trim() !== email.toLowerCase().trim()
      );
      saveLocalStorage('aldorra_admin_credentials', updated);
      return { adminCredentials: updated };
    });
  },
}));
