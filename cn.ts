import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Mail } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function LegalPage() {
  const { slug } = useParams();
  const { state } = useApp();
  const page = state.legalPages.find(p => p.slug === slug);
  const th = state.theme.themes[state.theme.currentTheme];
  const contentRef = useRef<HTMLDivElement>(null);

  // Execute <script> tags inside content
  useEffect(() => {
    if (!contentRef.current) return;
    const scripts = contentRef.current.querySelectorAll('script');
    scripts.forEach(oldScript => {
      const newScript = document.createElement('script');
      Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
      newScript.textContent = oldScript.textContent;
      oldScript.parentNode?.replaceChild(newScript, oldScript);
    });
  }, [page?.content]);

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center"><div className="text-6xl mb-4">📄</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">الصفحة غير موجودة</h2>
          <Link to="/" className="text-rose-600 hover:underline">العودة للرئيسية</Link></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className={`bg-gradient-to-br ${th.gradientClass} py-12 sm:py-16`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-black text-white">{page.title}</h1>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-gray-100">
          <div ref={contentRef} className="prose prose-lg max-w-none rtl" dangerouslySetInnerHTML={{ __html: page.content }} />
        </div>
        {slug === 'contact' && (
          <div className="mt-8 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 text-center border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-3">تواصل معنا مباشرة</h3>
            <a href={`mailto:${state.settings.contactEmail}`} className="inline-flex items-center gap-2 px-6 py-3 bg-white text-rose-600 font-bold rounded-xl hover:bg-gray-50 transition-all border border-gray-200 shadow-sm">
              <Mail size={18} /> {state.settings.contactEmail}
            </a>
          </div>
        )}
      </div>
      <style>{`
        .prose h2 { font-size: 1.6rem; font-weight: 800; margin-top: 1.5rem; margin-bottom: 0.75rem; color: #111827; }
        .prose h3 { font-size: 1.3rem; font-weight: 700; margin-top: 1.25rem; margin-bottom: 0.5rem; color: #1f2937; }
        .prose p { margin-bottom: 0.75rem; line-height: 1.9; color: #4b5563; font-size: 1.05rem; }
        .prose strong { font-weight: 700; color: #111827; }
        .prose ul { list-style: disc; padding-right: 1.5rem; }
        .prose li { margin-bottom: 0.25rem; color: #4b5563; line-height: 1.8; }
        .prose a { color: #e11d48; text-decoration: underline; }
        .prose iframe { max-width: 100% !important; border-radius: 1rem; margin: 1rem 0; }
        .prose ins { display: block; max-width: 100%; overflow: hidden; }
        .prose script { display: none; }
      `}</style>
    </div>
  );
}
