import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Clock, Eye, BookOpen } from 'lucide-react';

export default function CategoryPage() {
  const { name } = useParams();
  const { state } = useApp();
  const decodedName = decodeURIComponent(name || '');
  const th = state.theme.themes[state.theme.currentTheme];
  const category = state.categories.find(c => c.name === decodedName);
  const articles = state.articles.filter(a => a.category === decodedName && a.status === 'published');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className={`bg-gradient-to-br ${th.gradientClass} py-16 sm:py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-16 h-16 mx-auto bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6"><BookOpen size={32} className="text-white" /></div>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">{category?.name || decodedName}</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">{category?.description || ''}</p>
          <div className="mt-4 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full"><span className="text-white text-sm font-medium">{articles.length} مقال</span></div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {articles.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border"><div className="text-6xl mb-4">📭</div><h3 className="text-xl font-bold">لا توجد مقالات</h3><Link to="/" className="text-rose-600 hover:underline mt-2 block">العودة للرئيسية</Link></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a, i) => (
              <Link key={a.id} to={`/article/${a.id}`} className="group bg-white rounded-2xl overflow-hidden border hover:shadow-xl hover:-translate-y-1 transition-all animate-fadeIn" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="relative"><img src={a.coverImage} alt={a.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform" /><div className="absolute top-3 right-3"><span className="px-3 py-1 bg-white/90 text-xs font-bold rounded-full" style={{ color: th.primary }}>{a.category}</span></div></div>
                <div className="p-5"><h3 className="font-bold text-lg line-clamp-3 group-hover:text-rose-600">{a.title}</h3><p className="text-gray-500 text-sm mt-2 line-clamp-2">{a.excerpt}</p>
                  <div className="flex items-center gap-4 mt-4 text-xs text-gray-400"><span className="flex items-center gap-1"><Clock size={14} />{a.readTime} د</span><span className="flex items-center gap-1"><Eye size={14} />{a.views.toLocaleString('ar-EG')}</span><span>{a.date}</span></div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
