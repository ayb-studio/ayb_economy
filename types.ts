import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import AdDisplay from '../components/AdDisplay';
import { Clock, Eye, ChevronLeft, TrendingUp, BookOpen, Play, Zap, Users, Wrench } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function HomePage() {
  const { state } = useApp();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const th = state.theme.themes[state.theme.currentTheme];

  useEffect(() => { if (searchQuery) setSelectedCategory('الكل'); }, [searchQuery]);

  let articles = [...state.articles].filter(a => a.status === 'published');
  if (searchQuery) articles = articles.filter(a => a.title.includes(searchQuery) || a.excerpt.includes(searchQuery) || a.tags.some((t: string) => t.includes(searchQuery)) || a.category.includes(searchQuery));
  if (selectedCategory !== 'الكل') articles = articles.filter(a => a.category === selectedCategory);

  const featuredArticles = state.articles.filter(a => a.featured && a.status === 'published');
  const categories = state.categories;
  const totalViews = state.articles.reduce((s: number, a) => s + a.views, 0);
  const categoryIcons: Record<string, typeof Play> = { 'youtube': Play, 'video': BookOpen, 'user': Users, 'trending-up': TrendingUp, 'cpu': Zap, 'wrench': Wrench };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className={`relative bg-gradient-to-br ${th.gradientClass} overflow-hidden`}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-5 py-2.5 rounded-full mb-8">
              <TrendingUp size={16} className="text-white" />
              <span className="text-white text-sm font-medium">مرجعك الأول للربح من الإنترنت</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-8">
              {state.settings.siteName}
            </h1>
            <p className="text-lg sm:text-xl text-white/90 mb-10 leading-relaxed max-w-2xl mx-auto">
              {state.settings.siteDescription}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="#articles" className="px-8 py-4 bg-white font-bold rounded-xl hover:bg-gray-50 transition-all shadow-2xl hover:-translate-y-0.5 text-lg" style={{ color: th.primary }}>
                تصفح المقالات
              </Link>
              <Link to="/about" className="px-8 py-4 bg-white/15 backdrop-blur-sm text-white font-bold rounded-xl hover:bg-white/25 transition-all border-2 border-white/30 text-lg">
                من نحن
              </Link>
            </div>

            {/* Subtle stat line inside hero */}
            <div className="flex items-center justify-center gap-6 sm:gap-10 mt-12 text-white/60 text-sm">
              <span>{state.articles.length} مقال</span>
              <span className="w-1 h-1 bg-white/30 rounded-full"></span>
              <span>{totalViews.toLocaleString('ar-EG')} مشاهدة</span>
              <span className="w-1 h-1 bg-white/30 rounded-full"></span>
              <span>{categories.length} أقسام</span>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Service Buttons */}
      {state.dynamicServices.filter(s => s.active).length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className={`grid gap-4 ${
            state.dynamicServices.filter(s => s.active).length <= 4
              ? 'grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
          }`}>
            {state.dynamicServices.filter(s => s.active).sort((a, b) => a.order - b.order).map(svc => (
              <Link key={svc.id} to={`/service/${svc.slug}`} className="group bg-white border border-gray-100 rounded-2xl p-6 text-center hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform text-2xl" style={{ backgroundColor: svc.color + '18', color: svc.color }}>{svc.icon}</div>
                <h3 className="font-bold text-sm text-gray-900">{svc.name}</h3>
                <p className="text-xs text-gray-400 mt-1 line-clamp-1">{svc.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-gray-900 mb-3">الأقسام</h2>
          <p className="text-gray-500 text-sm">اختر القسم الذي يهمك وابدأ التعلم</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(cat => {
            const Icon = categoryIcons[cat.icon] || TrendingUp;
            const count = state.articles.filter(a => a.category === cat.name && a.status === 'published').length;
            return (
              <Link key={cat.id} to={`/category/${encodeURIComponent(cat.name)}`} className="group bg-white border border-gray-100 rounded-2xl p-5 text-center hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: cat.color + '15', color: cat.color }}>
                  <Icon size={26} />
                </div>
                <h3 className="font-bold text-sm text-gray-800 mb-1.5">{cat.name}</h3>
                <p className="text-xs text-gray-400">{count} مقال</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Home Top Ad */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12"><AdDisplay location="home_top" /></div>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && !searchQuery && selectedCategory === 'الكل' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
          <div className="flex items-center gap-3 mb-8">
            <div className={`w-1.5 h-8 bg-gradient-to-b ${th.gradientClass} rounded-full`}></div>
            <div>
              <h2 className="text-2xl font-black text-gray-900">⭐ مقالات مميزة</h2>
              <p className="text-sm text-gray-400 mt-0.5">أهم المقالات المختارة لك</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredArticles.map((article, i) => <ArticleCard key={article.id} article={article} index={i} theme={th} />)}
          </div>
        </section>
      )}

      {/* Home Middle Ad */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6"><AdDisplay location="home_middle" /></div>

      {/* All Articles */}
      <section id="articles" className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-8">
          <div className="flex items-center gap-3">
            <div className={`w-1.5 h-8 bg-gradient-to-b ${th.gradientClass} rounded-full`}></div>
            <div>
              <h2 className="text-2xl font-black text-gray-900">
                {searchQuery ? `🔍 نتائج البحث عن "${searchQuery}"` : 'أحدث المقالات'}
              </h2>
              <p className="text-sm text-gray-400 mt-0.5">{articles.length} مقال</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('الكل')}
              className="px-4 py-2 text-sm font-medium rounded-xl transition-all"
              style={selectedCategory === 'الكل' ? { background: `linear-gradient(135deg, ${th.primary}, ${th.accent})`, color: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' } : { background: '#f3f4f6', color: '#4b5563' }}
            >الكل</button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className="px-4 py-2 text-sm font-medium rounded-xl transition-all"
                style={selectedCategory === cat.name ? { background: `linear-gradient(135deg, ${th.primary}, ${th.accent})`, color: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' } : { background: '#f3f4f6', color: '#4b5563' }}
              >{cat.name}</button>
            ))}
          </div>
        </div>

        {articles.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-gray-100">
            <div className="text-7xl mb-5">🔍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">لا توجد نتائج</h3>
            <p className="text-gray-500 mb-4">لم نجد مقالات تطابق بحثك</p>
            <button onClick={() => { setSelectedCategory('الكل'); window.location.hash = '#/'; }} className="text-rose-500 hover:text-rose-600 font-medium underline">عرض جميع المقالات</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, i) => <ArticleCard key={article.id} article={article} index={i} theme={th} />)}
          </div>
        )}
      </section>
    </div>
  );
}

function ArticleCard({ article, index, theme }: { article: any; index: number; theme: any }) {
  return (
    <Link to={`/article/${article.id}`} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 animate-fadeIn" style={{ animationDelay: `${index * 0.08}s` }}>
      <div className="relative overflow-hidden">
        <img src={article.coverImage} alt={article.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-xs font-bold rounded-full shadow-sm" style={{ color: theme.primary }}>{article.category}</span>
        </div>
        {article.featured && (
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 bg-amber-400 text-white text-xs font-bold rounded-full shadow-sm">⭐ مميز</span>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-3 group-hover:text-rose-600 transition-colors leading-snug">{article.title}</h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-3 leading-relaxed">{article.excerpt}</p>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Clock size={14} />{article.readTime} د</span>
            <span className="flex items-center gap-1"><Eye size={14} />{article.views.toLocaleString('ar-EG')}</span>
          </div>
          <span className="flex items-center gap-1 text-rose-500 font-semibold group-hover:gap-2 transition-all">
            اقرأ أكثر <ChevronLeft size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}
