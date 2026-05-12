import { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Play } from 'lucide-react';

export default function DynamicServicePage() {
  const { slug } = useParams();
  const { state } = useApp();
  const th = state.theme.themes[state.theme.currentTheme];
  const service = state.dynamicServices.find(s => s.slug === decodeURIComponent(slug || '') && s.active);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      const scripts = contentRef.current.querySelectorAll('script');
      scripts.forEach(s => { const ns = document.createElement('script'); Array.from(s.attributes).forEach(a => ns.setAttribute(a.name, a.value)); ns.textContent = s.textContent; s.parentNode?.replaceChild(ns, s); });
    }
  }, [service?.pageContent]);

  if (!service) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="text-center"><div className="text-6xl mb-4">😕</div><h2 className="text-2xl font-bold">الخدمة غير موجودة</h2><Link to="/" className="text-rose-600 hover:underline block mt-2">العودة للرئيسية</Link></div></div>
  );

  const ytId = service.videoUrl ? (service.videoUrl.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/) || [])[1] : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className={`bg-gradient-to-br ${th.gradientClass} py-16 sm:py-20`} style={service.coverImage ? { backgroundImage: `url(${service.coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}>
        <div className={`max-w-7xl mx-auto px-4 text-center ${service.coverImage ? 'bg-black/40 py-16 rounded-3xl mx-4' : ''}`}>
          <div className="w-16 h-16 mx-auto bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 text-3xl">{service.icon}</div>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">{service.name}</h1>
          <p className="text-white/80 max-w-xl mx-auto">{service.description}</p>
        </div>
      </div>

      {/* Price + CTA */}
      {service.price && (
        <div className="max-w-4xl mx-auto px-4 -mt-8 relative z-10">
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-right">
              {service.discountPercent && service.discountPrice ? (
                <div>
                  <span className="text-gray-400 line-through text-lg">{service.price}</span>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <span className="text-3xl font-black" style={{ color: th.primary }}>{service.discountPrice}</span>
                    <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded-full">-{service.discountPercent}</span>
                  </div>
                </div>
              ) : (
                <span className="text-3xl font-black" style={{ color: th.primary }}>{service.price}</span>
              )}
              {service.duration && <p className="text-sm text-gray-400">كل {service.duration}</p>}
            </div>
            <div className="flex gap-3">
              {service.whatsapp && (
                <a href={`https://wa.me/${service.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`مرحباً، أريد ${service.name}`)}`} target="_blank" rel="noopener" className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-all shadow-lg">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  واتساب
                </a>
              )}
              <Link to={`/s/${service.slug}`} className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${th.gradientClass} text-white font-bold rounded-xl hover:opacity-90 shadow-lg`}>
                ابدأ الآن <Play size={18} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* YouTube Video */}
      {ytId && (
        <div className="max-w-4xl mx-auto px-4 mt-6">
          <div className="bg-white rounded-2xl border p-4">
            <div className="relative pb-[56.25%] h-0 rounded-xl overflow-hidden">
              <iframe src={`https://www.youtube.com/embed/${ytId}`} className="absolute top-0 left-0 w-full h-full border-0" allowFullScreen title="video" />
            </div>
          </div>
        </div>
      )}

      {/* Page Content */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border">
          <div ref={contentRef} className="prose prose-lg max-w-none rtl" dangerouslySetInnerHTML={{ __html: service.pageContent || '<p>لا يوجد محتوى بعد</p>' }} />
        </div>
      </div>

      {/* CTA bottom */}
      {service.price && (
        <div className="max-w-lg mx-auto px-4 pb-16 text-center">
          <h3 className="text-xl font-black text-gray-900 mb-3">جاهز للبدء؟</h3>
          <div className="flex justify-center gap-3">
            {service.whatsapp && (
              <a href={`https://wa.me/${service.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener" className="flex items-center gap-2 px-8 py-4 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 shadow-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                تواصل واتساب
              </a>
            )}
            <Link to={`/s/${service.slug}`} className={`flex items-center gap-2 px-8 py-4 bg-gradient-to-r ${th.gradientClass} text-white font-bold rounded-xl hover:opacity-90 shadow-lg`}>
              ابدأ الآن
            </Link>
          </div>
        </div>
      )}

      <style>{`
        .prose h2{font-size:1.6rem;font-weight:800;margin:1.5rem 0 0.75rem;color:#111827}
        .prose h3{font-size:1.3rem;font-weight:700;margin:1.25rem 0 0.5rem}
        .prose p{margin-bottom:0.75rem;line-height:1.9;color:#4b5563;font-size:1.05rem}
        .prose ul{padding-right:1.5rem}
        .prose li{margin-bottom:0.25rem;line-height:1.8;color:#4b5563}
        .prose img{max-width:100%;border-radius:1rem}
        .prose iframe{max-width:100%;border-radius:1rem}
        .prose script{display:none}
        .prose strong{font-weight:700;color:#111827}
      `}</style>
    </div>
  );
}
