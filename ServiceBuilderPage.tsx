import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function CourseDetailPage() {
  const { id } = useParams();
  const { state } = useApp();
  const th = state.theme.themes[state.theme.currentTheme];
  const course = state.courses.find(c => c.id === id && c.active);
  const [activeLesson, setActiveLesson] = useState(0);

  if (!course) return <div className="min-h-screen flex items-center justify-center"><div className="text-center"><div className="text-6xl mb-4">😕</div><h2 className="text-2xl font-bold">الكورس غير موجود</h2><Link to="/courses" className="text-rose-600 hover:underline block mt-2">العودة للكورسات</Link></div></div>;

  const lesson = course.lessons.sort((a, b) => a.order - b.order)[activeLesson];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className={`bg-gradient-to-br ${th.gradientClass} py-12`}>
        <div className="max-w-7xl mx-auto px-4">
          <Link to="/courses" className="text-white/70 text-sm hover:text-white mb-4 inline-flex items-center gap-1"><ArrowRight size={14} className="rotate-180" /> الكورسات</Link>
          <h1 className="text-2xl sm:text-3xl font-black text-white">{course.title}</h1>
          <p className="text-white/70 mt-1">المدرب: {course.instructor} • {course.lessons.length} دروس</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border p-6 sm:p-8">
            {lesson ? (
              <>
                {lesson.videoUrl && (
                  <div className="relative pb-[56.25%] h-0 mb-6 rounded-xl overflow-hidden">
                    <iframe src={lesson.videoUrl.replace('watch?v=', 'embed/')} className="absolute top-0 left-0 w-full h-full border-0 rounded-xl" allowFullScreen />
                  </div>
                )}
                <h2 className="text-xl font-bold text-gray-900 mb-4">{activeLesson + 1}. {lesson.title}</h2>
                <div className="prose prose-sm max-w-none rtl" dangerouslySetInnerHTML={{ __html: lesson.content || '<p>لا يوجد محتوى بعد</p>' }} />
                <div className="flex gap-3 mt-8 pt-4 border-t">
                  {activeLesson > 0 && <button onClick={() => setActiveLesson(activeLesson - 1)} className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium hover:bg-gray-200">← السابق</button>}
                  {activeLesson < course.lessons.length - 1 && <button onClick={() => setActiveLesson(activeLesson + 1)} className={`px-4 py-2 bg-gradient-to-r ${th.gradientClass} text-white rounded-lg text-sm font-medium hover:opacity-90 mr-auto`}>التالي →</button>}
                </div>
              </>
            ) : <p className="text-gray-400 text-center py-8">لا توجد دروس بعد</p>}
          </div>
        </div>
        <div className="bg-white rounded-2xl border p-5 h-fit">
          <h3 className="font-bold text-lg mb-4">📋 محتوى الكورس</h3>
          <div className="space-y-2">
            {course.lessons.sort((a, b) => a.order - b.order).map((l, i) => (
              <button key={l.id} onClick={() => setActiveLesson(i)} className={`w-full text-right px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${activeLesson === i ? 'bg-rose-50 text-rose-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                {i + 1}. {l.title}
              </button>
            ))}
            {course.lessons.length === 0 && <p className="text-gray-400 text-sm">لا توجد دروس بعد</p>}
          </div>
        </div>
      </div>
      <style>{`.prose h2{font-size:1.4rem;font-weight:800;margin:1rem 0}.prose p{margin-bottom:0.75rem;line-height:1.8}.prose img{max-width:100%;border-radius:1rem}`}</style>
    </div>
  );
}
