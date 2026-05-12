import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import AdDisplay from '../components/AdDisplay';
import { Clock, Eye, Calendar, ArrowRight, Tag, Share2 } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function ArticlePage() {
  const { id } = useParams();
  const { state, dispatch } = useApp();
  const article = state.articles.find(a => a.id === id);
  const th = state.theme.themes[state.theme.currentTheme];
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (article) dispatch({ type: 'INCREMENT_VIEWS', payload: article.id });
  }, [article?.id]);

  // Execute <script> tags inside article content (AdSense, Adsterra, etc.)
  useEffect(() => {
    if (!contentRef.current) return;
    const container = contentRef.current;
    const scripts = container.querySelectorAll('script');
    scripts.forEach(oldScript => {
      const newScript = document.createElement('script');
      // Copy all attributes
      Array.from(oldScript.attributes).forEach(attr => {
        newScript.setAttribute(attr.name, attr.value);
      });
      // Copy inline code
      newScript.textContent = oldScript.textContent;
      // Replace in DOM
      oldScript.parentNode?.replaceChild(newScript, oldScript);
    });
  }, [article?.content]);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center"><div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">المقال غير موجود</h2>
          <Link to="/" className="text-rose-600 hover:underline">العودة للرئيسية</Link></div>
      </div>
    );
  }

  const relatedArticles = state.articles.filter(a => a.category === article.category && a.id !== article.id && a.status === 'published').slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-72 sm:h-96 overflow-hidden">
        <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div className="absolute bottom-0 right-0 left-0 p-6 sm:p-10">
          <div className="max-w-4xl mx-auto">
            <span className={`inline-block px-3 py-1 bg-gradient-to-r ${th.gradientClass} text-white text-xs font-bold rounded-full mb-4`}>{article.category}</span>
            <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">{article.title}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-100">
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5"><Calendar size={16} />{article.date}</span>
            <span className="flex items-center gap-1.5"><Clock size={16} />{article.readTime} دقيقة</span>
            <span className="flex items-center gap-1.5"><Eye size={16} />{article.views.toLocaleString('ar-EG')} مشاهدة</span>
            <span className="mr-auto px-3 py-1 bg-gray-100 rounded-full text-gray-700 font-medium">بقلم: {article.author}</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6"><AdDisplay location="article_top" articleId={article.id} /></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-gray-100">
          <AdDisplay location="article_middle" articleId={article.id} />
          <div ref={contentRef} className="prose prose-lg max-w-none rtl" dangerouslySetInnerHTML={{ __html: article.content }} />
        </div>

        <div className="mt-6"><AdDisplay location="article_bottom" articleId={article.id} /></div>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Tag size={18} className="text-gray-400" />
          {article.tags.map((tag: string) => (
            <span key={tag} className="px-3 py-1.5 bg-gray-100 text-gray-600 text-sm rounded-lg hover:bg-gray-200 cursor-pointer">#{tag}</span>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3">
          <Share2 size={18} className="text-gray-400" />
          <span className="text-gray-600 text-sm">شارك المقال:</span>
          <button className="px-4 py-2 bg-sky-50 text-sky-600 text-sm font-medium rounded-lg hover:bg-sky-100">تويتر</button>
          <button className="px-4 py-2 bg-green-50 text-green-600 text-sm font-medium rounded-lg hover:bg-green-100">واتساب</button>
        </div>
      </div>

      {relatedArticles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="flex items-center gap-3 mb-8"><div className={`w-1 h-8 bg-gradient-to-b ${th.gradientClass} rounded-full`}></div><h2 className="text-2xl font-black text-gray-900">مقالات ذات صلة</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map(rel => (
              <Link key={rel.id} to={`/article/${rel.id}`} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all">
                <img src={rel.coverImage} alt={rel.title} className="w-full h-40 object-cover group-hover:scale-105 transition-transform" />
                <div className="p-4"><h3 className="font-bold text-gray-900 group-hover:text-rose-600 transition-colors line-clamp-2">{rel.title}</h3>
                  <div className="flex items-center gap-3 mt-3 text-xs text-gray-400"><span className="flex items-center gap-1"><Clock size={14} />{rel.readTime} د</span>
                    <span className="flex items-center gap-1 text-rose-500 font-medium">اقرأ <ArrowRight size={14} className="rotate-180" /></span></div></div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <style>{`
        .prose h2 { font-size: 1.6rem; font-weight: 800; margin-top: 1.5rem; margin-bottom: 0.75rem; color: #111827; }
        .prose h3 { font-size: 1.3rem; font-weight: 700; margin-top: 1.25rem; margin-bottom: 0.5rem; color: #1f2937; }
        .prose p { margin-bottom: 0.75rem; line-height: 1.9; color: #4b5563; font-size: 1.05rem; }
        .prose strong { font-weight: 700; color: #111827; }
        .prose ul { list-style: disc; padding-right: 1.5rem; margin-bottom: 0.75rem; }
        .prose li { margin-bottom: 0.25rem; color: #4b5563; line-height: 1.8; }
        .prose a { color: #e11d48; text-decoration: underline; }
        .prose img.article-image, .prose img { max-width: 100%; border-radius: 1rem; margin: 1rem 0; }
        .prose .video-wrapper { position: relative; padding-bottom: 56.25%; height: 0; margin: 1.5rem 0; border-radius: 1rem; overflow: hidden; }
        .prose .video-wrapper iframe { position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 1rem; }
        .prose iframe { max-width: 100% !important; border-radius: 1rem; margin: 1rem 0; }
        .prose ins { display: block; max-width: 100%; overflow: hidden; }
        .prose script { display: none; }
      `}</style>
    </div>
  );
}
