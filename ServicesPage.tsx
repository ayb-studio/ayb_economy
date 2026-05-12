import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BookOpen, Play } from 'lucide-react';

export default function CoursesPage() {
  const { state } = useApp();
  const th = state.theme.themes[state.theme.currentTheme];
  const courses = state.courses.filter(c => c.active);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className={`bg-gradient-to-br ${th.gradientClass} py-16`}>
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">🎓 الكورسات والتدريب</h1>
          <p className="text-white/80">تعلم المهارات التي تحتاجها للربح من الإنترنت</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        {courses.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border"><div className="text-6xl mb-4">📚</div><h3 className="text-xl font-bold">لا توجد كورسات حالياً</h3><p className="text-gray-500">تابعنا للإعلان عن كورسات جديدة</p></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c, i) => (
              <Link key={c.id} to={`/course/${c.id}`} className="group bg-white rounded-2xl overflow-hidden border hover:shadow-xl hover:-translate-y-1 transition-all animate-fadeIn" style={{ animationDelay: `${i * 0.1}s` }}>
                <img src={c.coverImage || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=350&fit=crop'} alt={c.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform" />
                <div className="p-5">
                  <h3 className="font-bold text-lg line-clamp-2 group-hover:text-rose-600 transition-colors">{c.title}</h3>
                  <p className="text-gray-500 text-sm mt-2 line-clamp-2">{c.description}</p>
                  <div className="flex items-center gap-4 mt-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><BookOpen size={14} />{c.lessons.length} درس</span>
                    <span className="flex items-center gap-1"><Play size={14} />{c.instructor}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
