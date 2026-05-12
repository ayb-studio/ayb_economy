import { useApp } from '../context/AppContext';
import { Mail, Target, Heart, Zap, Users } from 'lucide-react';

export default function AboutPage() {
  const { state } = useApp();
  const th = state.theme.themes[state.theme.currentTheme];
  const totalViews = state.articles.filter(a => a.status === 'published').reduce((s: number, a) => s + a.views, 0);

  const values = [
    { icon: '📝', title: 'محتوى عربي أصيل', desc: 'نكتب بالعربية الفصحى البسيطة لنكون مرجعاً للمجتمع العربي' },
    { icon: '🎯', title: 'دقة المعلومات', desc: 'كل مقال مدقّق ومُحدث لضمان أفضل نصائح ومعلومات' },
    { icon: '💡', title: 'تجربة عملية', desc: 'محتوى مبني على تجربة حقيقية وليس مجرد نظريات' },
    { icon: '🤝', title: 'مجتمع متفاعل', desc: 'نعمل على بناء مجتمع عربي داعم ومتبادل الفائدة' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${th.gradientClass} rounded-3xl flex items-center justify-center mb-8 shadow-2xl`}>
            <span className="text-white font-black text-3xl">A</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-8">من نحن</h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {state.settings.siteDescription}. نحن نؤمن بأن كل شخص عربي يمكنه أن يبني مستقبلاً رقمياً مشرقاً.
          </p>

          {/* Stats line */}
          <div className="flex items-center justify-center gap-8 mt-12 text-white/40 text-sm">
            <div className="text-center">
              <div className="text-3xl font-black text-white">{state.articles.filter(a => a.status === 'published').length}</div>
              <div className="mt-1">مقال منشور</div>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="text-center">
              <div className="text-3xl font-black text-white">{totalViews.toLocaleString('ar-EG')}</div>
              <div className="mt-1">مشاهدة</div>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="text-center">
              <div className="text-3xl font-black text-white">{state.categories.length}</div>
              <div className="mt-1">تصنيف</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-rose-50 text-rose-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Target size={16} /> مهمتنا
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-6 leading-tight">نساعدك على تحقيق الحرية المالية عبر الإنترنت</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Ayb Economy وُلدت من فكرة بسيطة: أن الجميع يستحق فرصة تعلم كيف يربح من الإنترنت.
              نوفر محتوى عربي عالي الجودة يساعدك على بناء حضورك الرقمي، تعلم المهارات المطلوبة،
              وتحقيق دخل حقيقي من منصات مختلفة.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              سواء أردت الربح من يوتيوب أو تعلم المونتاج أو بناء علامتك الشخصية — نحن هنا لإرشادك في كل خطوة.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Heart size={20} />, label: 'مقالات مجانية', color: 'text-rose-500' },
                { icon: <Zap size={20} />, label: 'تحديثات مستمرة', color: 'text-amber-500' },
                { icon: <Users size={20} />, label: 'مجتمع عربي', color: 'text-cyan-500' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <span className={item.color}>{item.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-rose-100 to-orange-100 rounded-3xl p-10 sm:p-12">
              <div className="space-y-5">
                {[
                  { label: 'دروس مونتاج', desc: 'تعلم DaVinci Resolve و Premiere Pro' },
                  { label: 'SEO يوتيوب', desc: 'استراتيجيات تصدر نتائج البحث' },
                  { label: 'براند شخصي', desc: 'بناء علامتك الرقمية من الصفر' },
                  { label: 'أدوات AI', desc: 'أحدث أدوات الذكاء الاصطناعي' },
                ].map((item, i) => (
                  <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl p-5">
                    <div className="text-rose-600 font-bold text-lg">{item.label}</div>
                    <div className="text-gray-500 text-sm">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-black text-gray-900 mb-4">قيمنا</h2>
            <p className="text-gray-500 max-w-xl mx-auto">المبادئ التي نؤمن بها ونبني عليها كل محتوى نقدمه</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-7 text-center hover:bg-gradient-to-br hover:from-rose-50 hover:to-orange-50 transition-all hover:-translate-y-1 border border-gray-100">
                <div className="text-5xl mb-5">{val.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2 text-lg">{val.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
        <div className={`bg-gradient-to-br ${th.gradientClass} rounded-3xl p-10 sm:p-14 text-center text-white shadow-2xl`}>
          <h2 className="text-3xl font-black mb-4">تواصل معنا</h2>
          <p className="text-white/80 mb-8 max-w-lg mx-auto">لديك سؤال أو اقتراح؟ لا تتردد في التواصل معنا</p>
          <a href={`mailto:${state.settings.contactEmail}`}
            className="inline-flex items-center gap-3 px-8 py-4 bg-white font-bold rounded-xl hover:bg-gray-50 transition-all shadow-lg text-lg"
            style={{ color: th.primary }}>
            <Mail size={20} />
            {state.settings.contactEmail}
          </a>
        </div>
      </section>
    </div>
  );
}
