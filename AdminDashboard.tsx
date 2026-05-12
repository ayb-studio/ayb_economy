import { Article, Category, SiteSettings, SocialLink, LegalPage, AppTheme, ThemeConfig, GlobalSEO } from '../types';

const themesList: ThemeConfig[] = [
  { name: 'الأحمر الوردي', primary: '#e11d48', primaryDark: '#be123c', accent: '#f97316', gradientFrom: 'from-rose-500', gradientTo: 'to-orange-500', gradientClass: 'from-rose-500 to-orange-500', primaryLight: '#fecdd3' },
  { name: 'الأزرق السماوي', primary: '#0284c7', primaryDark: '#0369a1', accent: '#06b6d4', gradientFrom: 'from-sky-500', gradientTo: 'to-cyan-500', gradientClass: 'from-sky-500 to-cyan-500', primaryLight: '#bae6fd' },
  { name: 'الأخضر الزمردي', primary: '#059669', primaryDark: '#047857', accent: '#10b981', gradientFrom: 'from-emerald-500', gradientTo: 'to-teal-500', gradientClass: 'from-emerald-500 to-teal-500', primaryLight: '#a7f3d0' },
  { name: 'البنفسجي', primary: '#7c3aed', primaryDark: '#6d28d9', accent: '#a855f7', gradientFrom: 'from-violet-500', gradientTo: 'to-purple-500', gradientClass: 'from-violet-500 to-purple-500', primaryLight: '#ddd6fe' },
];

const defaultSocialLinks: SocialLink[] = [
  { id: '1', name: 'يوتيوب', url: '#', icon: 'YT' },
  { id: '2', name: 'تويتر', url: '#', icon: 'X' },
  { id: '3', name: 'انستغرام', url: '#', icon: 'IG' },
  { id: '4', name: 'فيسبوك', url: '#', icon: 'FB' },
];

export const initialCategories: Category[] = [
  { id: '1', name: 'الربح من يوتيوب', description: 'كل ما تحتاج معرفته عن تحقيق الدخل من قناة يوتيوب', icon: 'youtube', color: '#FF0000', articleCount: 0 },
  { id: '2', name: 'تحرير الفيديو', description: 'دروس مونتاج احترافية بأحدث البرامج', icon: 'video', color: '#8B5CF6', articleCount: 0 },
  { id: '3', name: 'البراند الشخصي', description: 'كيف تبني حضورك الرقمي وعلامتك الشخصية', icon: 'user', color: '#06B6D4', articleCount: 0 },
  { id: '4', name: 'التسويق الرقمي', description: 'استراتيجيات التسويق الإلكتروني والربح من الإنترنت', icon: 'trending-up', color: '#F59E0B', articleCount: 0 },
  { id: '5', name: 'الذكاء الاصطناعي', description: 'أدوات وتطبيقات الذكاء الاصطناعي للمبدعين', icon: 'cpu', color: '#10B981', articleCount: 0 },
  { id: '6', name: 'أدوات وإضافات', description: 'أفضل الأدوات والإضافات لزيادة إنتاجيتك', icon: 'wrench', color: '#6366F1', articleCount: 0 },
];

export const initialArticles: Article[] = [
  {
    id: '1',
    title: 'الدليل الشامل للربح من يوتيوب 2025',
    excerpt: 'تعرف على جميع طرق الربح من يوتيوب من البداية وحتى الاحتراف.',
    content: `<h2>أولاً: متطلبات الانضمام لبرنامج شركاء يوتيوب</h2><p>للاشتراك في يوتيوب بارتنر تحتاج إلى 1000 مشترك و4000 ساعة مشاهدة.</p><h2>مصادر الربح من يوتيوب</h2><p><strong>1. الإعلانات (AdSense)</strong> - أشهر طريقة للربح من يوتيوب تعتمد على نوع المحتوى وجمهورك.</p><p><strong>2. العضويات</strong> - اشتراكات شهرية بمزايا حصرية.</p><p><strong>3. الرعايات</strong> - التعاقد مع شركات للترويج.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=450&fit=crop',
    category: 'الربح من يوتيوب',
    author: 'Ayb',
    date: '2025-01-15',
    readTime: 8,
    views: 12453,
    tags: ['يوتيوب', 'ربح', 'بارتنر'],
    featured: true,
    status: 'published' as const,
  },
  {
    id: '2',
    title: 'تعلم المونتاج مع DaVinci Resolve مجاناً',
    excerpt: 'دليلك الكامل لتعلم تحرير الفيديو الاحترافي باستخدام DaVinci Resolve.',
    content: `<h2>لماذا DaVinci Resolve؟</h2><p>برنامج تحرير فيديو مجاني واحترافي يستخدمه صناع المحتوى حول العالم.</p><p><strong>مميزات:</strong> مجاني - تصحيح ألوان احترافي - مؤثرات بصرية - معالجة صوتية.</p><h2>واجهة البرنامج</h2><p>يتكون من عدة تبويبات: Media للاستيراد، Cut للقص السريع، Edit للتحرير، Fusion للمؤثرات، Color للألوان، Audio للصوت.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1574717025058-2f3db2d6a407?w=800&h=450&fit=crop',
    category: 'تحرير الفيديو',
    author: 'Ayb',
    date: '2025-01-12',
    readTime: 10,
    views: 8921,
    tags: ['مونتاج', 'DaVinci', 'مجاني'],
    featured: true,
    status: 'published' as const,
  },
  {
    id: '3',
    title: 'كيف تبني براند شخصي قوي في 2025',
    excerpt: 'استراتيجيات عملية لبناء علامة شخصية مميزة تجذب الجمهور وتحقق الأرباح.',
    content: `<h2>أهمية البراند الشخصي</h2><p>في عصر المحتوى الرقمي هو بطاقتك التعريفية ومصدر ثقة وأداة تسويق.</p><h2>خطوات بناء البراند</h2><p><strong>حدد هويتك:</strong> خبرتك - جمهورك - ما يميزك.</p><p><strong>اختر منصاتك:</strong> يوتيوب - تويتر - انستغرام - تيك توك.</p><p><strong>أنشئ محتوى متسق:</strong> حافظ على جودة موحدة وانشر بانتظام.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=450&fit=crop',
    category: 'البراند الشخصي',
    author: 'Ayb',
    date: '2025-01-10',
    readTime: 7,
    views: 15230,
    tags: ['براند شخصي', 'هوية رقمية'],
    featured: true,
    status: 'published' as const,
  },
  {
    id: '4',
    title: 'أفضل 10 أدوات ذكاء اصطناعي لصناع المحتوى',
    excerpt: 'مجموعة مختارة من أقوى أدوات الذكاء الاصطناعي لإنتاج محتوى أفضل وأسرع.',
    content: `<h2>أدوات الكتابة</h2><p><strong>ChatGPT:</strong> كتابة نصوص وتوليد أفكار. <strong>Jasper:</strong> متخصص في التسويق.</p><h2>أدوات الصور</h2><p><strong>Midjourney:</strong> إنشاء صور فنية. <strong>DALL-E:</strong> سهل ومناسب للمبتدئين.</p><h2>أدوات الفيديو والصوت</h2><p><strong>Runway ML:</strong> مؤثرات بصرية. <strong>ElevenLabs:</strong> تحويل نص إلى كلام.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=450&fit=crop',
    category: 'الذكاء الاصطناعي',
    author: 'Ayb',
    date: '2025-01-08',
    readTime: 6,
    views: 21045,
    tags: ['ذكاء اصطناعي', 'AI'],
    featured: false,
    status: 'published' as const,
  },
  {
    id: '5',
    title: 'استراتيجيات SEO لليوتيوب لزيادة المشاهدات',
    excerpt: 'تعلم كيف تحسن ظهور فيديوهاتك في نتائج البحث على يوتيوب.',
    content: `<h2>عناصر SEO لليوتيوب</h2><p><strong>العنوان:</strong> كلمات مفتاحية في البداية، طول مثالي 50-70 حرف.</p><p><strong>الوصف:</strong> تفصيلي مع كلمات مفتاحية، طول 200-300 كلمة.</p><p><strong>الوسوم:</strong> رئيسية وثانوية، ابحث عن وسوم المنافسين.</p><p><strong>الصورة المصغرة:</strong> واضحة وجذابة بألوان متباينة.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=450&fit=crop',
    category: 'الربح من يوتيوب',
    author: 'Ayb',
    date: '2025-01-05',
    readTime: 9,
    views: 9870,
    tags: ['SEO', 'يوتيوب'],
    featured: false,
    status: 'published' as const,
  },
  {
    id: '6',
    title: 'دليلك لتعلم Adobe Premiere Pro من الصفر',
    excerpt: 'تعلم أساسيات تحرير الفيديو مع أدوبي بريمير برو خطوة بخطوة.',
    content: `<h2>لماذا Premiere Pro؟</h2><p>الأكثر شيوعاً في صناعة المحتوى، تكامل مع برامج أدوبي، إضافات هائلة.</p><h2>واجهة البرنامج</h2><p><strong>منطقة المشروع:</strong> إدارة الملفات. <strong>التايم لاين:</strong> ترتيب الفيديوهات.</p><h2>أساسيات التحرير</h2><p>القص بأداة Razor، الانتقالات Cross Dissolve، النصوص Essential Graphics، الألوان Lumetri Color.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=800&h=450&fit=crop',
    category: 'تحرير الفيديو',
    author: 'Ayb',
    date: '2025-01-03',
    readTime: 12,
    views: 18560,
    tags: ['Premiere Pro', 'مونتاج'],
    featured: false,
    status: 'published' as const,
  },
];

export const defaultSettings: SiteSettings = {
  siteName: 'Ayb Economy',
  siteDescription: 'مرجعك الشامل للربح من الإنترنت، يوتيوب، المونتاج، والبراند الشخصي',
  siteLogo: '',
  contactEmail: 'contact@aybeconomy.com',
  facebookUrl: '#',
  twitterUrl: '#',
  youtubeUrl: '#',
  instagramUrl: '#',
  socialLinks: defaultSocialLinks,
};

export const defaultLegalPages: LegalPage[] = [
  {
    id: 'privacy',
    slug: 'privacy',
    title: 'سياسة الخصوصية',
    content: `<h2>سياسة الخصوصية لموقع Ayb Economy</h2>
<p>آخر تحديث: 2025</p>
<h3>المعلومات التي نجمعها</h3>
<p>نحن لا نجمع أي معلومات شخصية عن زوار موقعنا. موقعنا هو موقع محتوى ثابت يقدم مقالات تعليمية.</p>
<h3>ملفات تعريف الارتباط (Cookies)</h3>
<p>قد نستخدم خدمات طرف ثالث مثل Google Analytics التي تستخدم ملفات تعريف الارتباط لتحليل حركة المرور على الموقع.</p>
<h3>روابط خارجية</h3>
<p>قد يحتوي موقعنا على روابط لمواقع خارجية. نحن غير مسؤولين عن محتوى أو ممارسات الخصوصية لتلك المواقع.</p>
<h3>تعديلات على سياسة الخصوصية</h3>
<p>نحتفظ بالحق في تحديث سياسة الخصوصية هذه في أي وقت. سيتم نشر أي تغييرات على هذه الصفحة.</p>
<h3>اتصل بنا</h3>
<p>إذا كان لديك أي أسئلة حول سياسة الخصوصية، يمكنك الاتصال بنا عبر البريد الإلكتروني.</p>`,
  },
  {
    id: 'terms',
    slug: 'terms',
    title: 'الشروط والأحكام',
    content: `<h2>الشروط والأحكام</h2>
<p>آخر تحديث: 2025</p>
<h3>قبول الشروط</h3>
<p>باستخدامك لموقع Ayb Economy، فإنك توافق على الالتزام بهذه الشروط والأحكام.</p>
<h3>المحتوى</h3>
<p>جميع المحتويات المنشورة على الموقع هي لأغراض تعليمية وإعلامية فقط. نحن لا نضمن دقة أو اكتمال المعلومات المقدمة.</p>
<h3>الملكية الفكرية</h3>
<p>جميع الحقوق محفوظة. لا يجوز نسخ أو إعادة نشر المحتوى دون إذن مسبق.</p>
<h3>حدود المسؤولية</h3>
<p>نحن غير مسؤولين عن أي خسائر أو أضرار تنشأ عن استخدام المعلومات الموجودة على موقعنا.</p>
<h3>تعديل الشروط</h3>
<p>نحتفظ بالحق في تعديل هذه الشروط في أي وقت، وسيتم إخطار المستخدمين بأي تغييرات جوهرية.</p>`,
  },
  {
    id: 'contact',
    slug: 'contact',
    title: 'اتصل بنا',
    content: `<h2>اتصل بنا</h2>
<p>نحن سعداء بتواصلك معنا! إذا كان لديك أي سؤال أو استفسار أو اقتراح، فلا تتردد في الاتصال بنا.</p>
<h3>البريد الإلكتروني</h3>
<p>يمكنك مراسلتنا على البريد الإلكتروني وسنرد عليك في أقرب وقت ممكن.</p>
<h3>مواقع التواصل الاجتماعي</h3>
<p>تابعنا على حساباتنا الرسمية للحصول على آخر التحديثات والمقالات الجديدة.</p>`,
  },
];

export const defaultTheme: AppTheme = {
  currentTheme: 0,
  themes: themesList,
};

export const defaultGlobalSEO: GlobalSEO = {
  siteTitle: 'Ayb Economy | الربح من الإنترنت ويوتيوب',
  siteDescription: 'مرجعك الشامل للربح من الإنترنت، يوتيوب، المونتاج، والبراند الشخصي - تعلم كيف تربح من يوتيوب وتبني علامتك الشخصية',
  globalKeywords: 'الربح من الإنترنت, الربح من يوتيوب, مونتاج, تحرير فيديو, براند شخصي, تسويق رقمي, SEO يوتيوب, DaVinci Resolve, Premiere Pro',
  favicon: '',
};
