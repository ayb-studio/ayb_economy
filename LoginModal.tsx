import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import LoginModal from './LoginModal';

export default function Footer() {
  const { state } = useApp();
  const t = state.theme;
  const th = t.themes[t.currentTheme];
  const [emailInput, setEmailInput] = useState('');
  const [showLogin, setShowLogin] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim() === state.secretCode) {
      setShowLogin(true);
      setEmailInput('');
    }
  };

  const footerLinks = [
    { title: 'الأقسام', links: [
      { label: 'الربح من يوتيوب', path: '/category/' + encodeURIComponent('الربح من يوتيوب') },
      { label: 'تحرير الفيديو', path: '/category/' + encodeURIComponent('تحرير الفيديو') },
      { label: 'البراند الشخصي', path: '/category/' + encodeURIComponent('البراند الشخصي') },
      { label: 'التسويق الرقمي', path: '/category/' + encodeURIComponent('التسويق الرقمي') },
      { label: 'الذكاء الاصطناعي', path: '/category/' + encodeURIComponent('الذكاء الاصطناعي') },
    ]},
    { title: 'روابط مهمة', links: [
      { label: 'الرئيسية', path: '/' },
      { label: 'من نحن', path: '/about' },
      { label: 'اتصل بنا', path: '/page/contact' },
      { label: 'سياسة الخصوصية', path: '/page/privacy' },
      { label: 'الشروط والأحكام', path: '/page/terms' },
    ]},
  ];

  return (
    <>
      <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className={`w-10 h-10 bg-gradient-to-br ${th.gradientClass} rounded-xl flex items-center justify-center`}>
                  <span className="text-white font-black text-lg">A</span>
                </div>
                <span className="text-xl font-black">{state.settings.siteName}</span>
              </Link>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{state.settings.siteDescription}</p>
              <div className="flex items-center gap-3">
                {state.settings.socialLinks.filter(l => l.url && l.url !== '#').slice(0, 3).map(s => (
                  <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 bg-slate-700/50 rounded-lg flex items-center justify-center transition-all hover:-translate-y-0.5 hover:bg-slate-600 text-white text-xs font-bold">
                    {s.icon}
                  </a>
                ))}
                <a href={`mailto:${state.settings.contactEmail}`} className="w-10 h-10 bg-slate-700/50 hover:bg-rose-500 rounded-lg flex items-center justify-center transition-all hover:-translate-y-0.5">
                  <Mail size={16} />
                </a>
              </div>
            </div>
            {footerLinks.map(section => (
              <div key={section.title}>
                <h3 className="text-base font-bold mb-4 text-white">{section.title}</h3>
                <ul className="space-y-2.5">
                  {section.links.map(link => (
                    <li key={link.path}><Link to={link.path} className="text-slate-400 text-sm hover:text-white transition-colors">{link.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="text-base font-bold mb-4">اشترك في النشرة</h3>
              <p className="text-slate-400 text-sm mb-4">احصل على أحدث المقالات والنصائح</p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="text"
                  value={emailInput}
                  onChange={e => setEmailInput(e.target.value)}
                  placeholder="بريدك الإلكتروني"
                  className="flex-1 px-4 py-2.5 bg-slate-700/50 border border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 text-white placeholder-slate-500"
                />
                <button type="submit" className={`px-5 py-2.5 bg-gradient-to-r ${th.gradientClass} text-sm font-bold rounded-lg hover:opacity-90 transition-all whitespace-nowrap`}>اشترك</button>
              </form>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm flex items-center gap-1">
              © 2025 {state.settings.siteName}. جميع الحقوق محفوظة <Heart size={14} className="text-rose-500 fill-rose-500" />
            </p>
            <div className="flex gap-4 text-xs text-slate-500">
              <Link to="/page/privacy" className="hover:text-white transition-colors">سياسة الخصوصية</Link>
              <Link to="/page/terms" className="hover:text-white transition-colors">الشروط والأحكام</Link>
              <Link to="/page/contact" className="hover:text-white transition-colors">اتصل بنا</Link>
            </div>
          </div>
        </div>
      </footer>
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </>
  );
}
