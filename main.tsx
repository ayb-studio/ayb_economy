import { createContext, useContext, useReducer, ReactNode } from 'react';
import {
  Article, Category, SiteSettings, LegalPage, AppTheme, SocialLink, ThemeConfig,
  GlobalSEO, AdPlacement, AdminCredentials,
  FeatureFlags, Consultation, Course, CourseLesson, Service, ServiceOrder, YouTubeVideo, DynamicService, ServiceSubmission,
} from '../types';
import { initialArticles, initialCategories, defaultSettings, defaultLegalPages, defaultTheme, defaultGlobalSEO } from '../data/initialData';

function load<T>(key: string, d: T): T { try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : d; } catch { return d; } }
function save(key: string, d: unknown) { try { localStorage.setItem(key, JSON.stringify(d)); } catch {} }

interface AppState {
  articles: Article[]; categories: Category[]; settings: SiteSettings;
  legalPages: LegalPage[]; theme: AppTheme; globalSEO: GlobalSEO; ads: AdPlacement[];
  adminCredentials: AdminCredentials; adminLoggedIn: boolean; pageViews: number;
  features: FeatureFlags;
  consultations: Consultation[];
  courses: Course[];
  services: Service[];
  serviceOrders: ServiceOrder[];
  youtubeVideos: YouTubeVideo[];
  dynamicServices: DynamicService[];
  serviceSubmissions: ServiceSubmission[];
  lang: 'ar' | 'fr' | 'en';
  darkMode: boolean;
  secretCode: string;
}

type Action =
  | { type: 'SET_ARTICLES'; payload: Article[] }
  | { type: 'ADD_ARTICLE'; payload: Article }
  | { type: 'UPDATE_ARTICLE'; payload: Article }
  | { type: 'DELETE_ARTICLE'; payload: string }
  | { type: 'SET_CATEGORIES'; payload: Category[] }
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'UPDATE_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: string }
  | { type: 'SET_SETTINGS'; payload: SiteSettings }
  | { type: 'ADD_SOCIAL_LINK'; payload: SocialLink }
  | { type: 'UPDATE_SOCIAL_LINK'; payload: SocialLink }
  | { type: 'DELETE_SOCIAL_LINK'; payload: string }
  | { type: 'INCREMENT_VIEWS'; payload: string }
  | { type: 'SET_LEGAL_PAGES'; payload: LegalPage[] }
  | { type: 'UPDATE_LEGAL_PAGE'; payload: LegalPage }
  | { type: 'SET_THEME'; payload: number }
  | { type: 'SET_THEMES'; payload: ThemeConfig[] }
  | { type: 'SET_GLOBAL_SEO'; payload: GlobalSEO }
  | { type: 'SET_ADS'; payload: AdPlacement[] }
  | { type: 'ADD_AD'; payload: AdPlacement }
  | { type: 'UPDATE_AD'; payload: AdPlacement }
  | { type: 'DELETE_AD'; payload: string }
  | { type: 'TOGGLE_AD'; payload: string }
  | { type: 'SET_CREDENTIALS'; payload: AdminCredentials }
  | { type: 'LOGIN'; payload: boolean }
  | { type: 'INCREMENT_PAGE_VIEW' }
  | { type: 'SET_FEATURES'; payload: FeatureFlags }
  | { type: 'SET_CONSULTATIONS'; payload: Consultation[] }
  | { type: 'ADD_CONSULTATION'; payload: Consultation }
  | { type: 'UPDATE_CONSULTATION'; payload: Consultation }
  | { type: 'DELETE_CONSULTATION'; payload: string }
  | { type: 'SET_COURSES'; payload: Course[] }
  | { type: 'ADD_COURSE'; payload: Course }
  | { type: 'UPDATE_COURSE'; payload: Course }
  | { type: 'DELETE_COURSE'; payload: string }
  | { type: 'ADD_LESSON'; payload: CourseLesson }
  | { type: 'UPDATE_LESSON'; payload: CourseLesson }
  | { type: 'DELETE_LESSON'; payload: { lessonId: string; courseId: string } }
  | { type: 'SET_SERVICES'; payload: Service[] }
  | { type: 'ADD_SERVICE'; payload: Service }
  | { type: 'UPDATE_SERVICE'; payload: Service }
  | { type: 'DELETE_SERVICE'; payload: string }
  | { type: 'SET_SERVICE_ORDERS'; payload: ServiceOrder[] }
  | { type: 'ADD_SERVICE_ORDER'; payload: ServiceOrder }
  | { type: 'UPDATE_SERVICE_ORDER'; payload: ServiceOrder }
  | { type: 'DELETE_SERVICE_ORDER'; payload: string }
  | { type: 'SET_YOUTUBE_VIDEOS'; payload: YouTubeVideo[] }
  | { type: 'ADD_YOUTUBE_VIDEO'; payload: YouTubeVideo }
  | { type: 'UPDATE_YOUTUBE_VIDEO'; payload: YouTubeVideo }
  | { type: 'DELETE_YOUTUBE_VIDEO'; payload: string }
  | { type: 'SET_DYNAMIC_SERVICES'; payload: DynamicService[] }
  | { type: 'ADD_DYNAMIC_SERVICE'; payload: DynamicService }
  | { type: 'UPDATE_DYNAMIC_SERVICE'; payload: DynamicService }
  | { type: 'DELETE_DYNAMIC_SERVICE'; payload: string }
  | { type: 'TOGGLE_DYNAMIC_SERVICE'; payload: string }
  | { type: 'SET_SUBMISSIONS'; payload: ServiceSubmission[] }
  | { type: 'ADD_SUBMISSION'; payload: ServiceSubmission }
  | { type: 'UPDATE_SUBMISSION'; payload: ServiceSubmission }
  | { type: 'DELETE_SUBMISSION'; payload: string }
  | { type: 'SET_LANG'; payload: 'ar' | 'fr' | 'en' }
  | { type: 'TOGGLE_DARKMODE' }
  | { type: 'SET_SECRET_CODE'; payload: string }
  | { type: 'RESET_ALL' };

const initialState: AppState = {
  articles: load('ayb_articles', initialArticles),
  categories: load('ayb_categories', initialCategories),
  settings: load('ayb_settings', defaultSettings),
  legalPages: load('ayb_legal', defaultLegalPages),
  theme: load('ayb_theme', defaultTheme),
  globalSEO: load('ayb_global_seo', defaultGlobalSEO),
  ads: load('ayb_ads', []),
  adminCredentials: load('ayb_admin_creds', { username: 'ayoubsd', password: '174741' }),
  adminLoggedIn: false,
  pageViews: load('ayb_pageviews', 0),
  features: load('ayb_features', { consultations: true, courses: true, services: true, youtube: true }),
  consultations: load('ayb_consultations', []),
  courses: load('ayb_courses', []),
  services: load('ayb_services', []),
  serviceOrders: load('ayb_service_orders', []),
  youtubeVideos: load('ayb_youtube_videos', []),
  dynamicServices: load('ayb_dynamic_services', [
    { id: 'ds1', name: 'استشارة', slug: 'consultations', icon: '💬', color: '#3b82f6', active: true, order: 1, description: 'اطلب استشارة من الخبراء', pageContent: '<p>مرحباً بك في صفحة الاستشارات</p>', steps: [] },
    { id: 'ds2', name: 'كورسات وتدريب', slug: 'courses', icon: '🎓', color: '#22c55e', active: true, order: 2, description: 'تعلم مهارات جديدة', pageContent: '<p>مرحباً بك في صفحة الكورسات</p>', steps: [] },
    { id: 'ds3', name: 'خدمات', slug: 'services', icon: '🔧', color: '#f59e0b', active: true, order: 3, description: 'خدمات احترافية', pageContent: '<p>مرحباً بك في صفحة الخدمات</p>', steps: [] },
    { id: 'ds4', name: 'قناتي اليوتيوب', slug: 'youtube', icon: '📺', color: '#ef4444', active: true, order: 4, description: 'أحدث الفيديوهات', pageContent: '<p>مرحباً بك في صفحة اليوتيوب</p>', steps: [] },
  ]),
  serviceSubmissions: load('ayb_submissions', []),
  lang: load('ayb_lang', 'ar'),
  darkMode: load('ayb_darkmode', false),
  secretCode: load('ayb_secret_code', '56570876'),
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_ARTICLES': { save('ayb_articles', action.payload); return { ...state, articles: action.payload }; }
    case 'ADD_ARTICLE': { const na = [action.payload, ...state.articles]; save('ayb_articles', na); return { ...state, articles: na }; }
    case 'UPDATE_ARTICLE': { const na = state.articles.map(a => a.id === action.payload.id ? action.payload : a); save('ayb_articles', na); return { ...state, articles: na }; }
    case 'DELETE_ARTICLE': { const na = state.articles.filter(a => a.id !== action.payload); save('ayb_articles', na); return { ...state, articles: na }; }
    case 'SET_CATEGORIES': { save('ayb_categories', action.payload); return { ...state, categories: action.payload }; }
    case 'ADD_CATEGORY': { const nc = [...state.categories, action.payload]; save('ayb_categories', nc); return { ...state, categories: nc }; }
    case 'UPDATE_CATEGORY': { const nc = state.categories.map(c => c.id === action.payload.id ? action.payload : c); save('ayb_categories', nc); return { ...state, categories: nc }; }
    case 'DELETE_CATEGORY': { const nc = state.categories.filter(c => c.id !== action.payload); save('ayb_categories', nc); return { ...state, categories: nc }; }
    case 'SET_SETTINGS': { save('ayb_settings', action.payload); return { ...state, settings: action.payload }; }
    case 'ADD_SOCIAL_LINK': { const nsl = [...state.settings.socialLinks, action.payload]; const ns = { ...state.settings, socialLinks: nsl }; save('ayb_settings', ns); return { ...state, settings: ns }; }
    case 'UPDATE_SOCIAL_LINK': { const nsl = state.settings.socialLinks.map(l => l.id === action.payload.id ? action.payload : l); const ns = { ...state.settings, socialLinks: nsl }; save('ayb_settings', ns); return { ...state, settings: ns }; }
    case 'DELETE_SOCIAL_LINK': { const nsl = state.settings.socialLinks.filter(l => l.id !== action.payload); const ns = { ...state.settings, socialLinks: nsl }; save('ayb_settings', ns); return { ...state, settings: ns }; }
    case 'INCREMENT_VIEWS': { const na = state.articles.map(a => a.id === action.payload ? { ...a, views: a.views + 1 } : a); save('ayb_articles', na); return { ...state, articles: na }; }
    case 'SET_LEGAL_PAGES': { save('ayb_legal', action.payload); return { ...state, legalPages: action.payload }; }
    case 'UPDATE_LEGAL_PAGE': { const np = state.legalPages.map(p => p.id === action.payload.id ? action.payload : p); save('ayb_legal', np); return { ...state, legalPages: np }; }
    case 'SET_THEME': { const nt = { ...state.theme, currentTheme: action.payload }; save('ayb_theme', nt); return { ...state, theme: nt }; }
    case 'SET_THEMES': { const nt = { ...state.theme, themes: action.payload }; save('ayb_theme', nt); return { ...state, theme: nt }; }
    case 'SET_GLOBAL_SEO': { save('ayb_global_seo', action.payload); return { ...state, globalSEO: action.payload }; }
    case 'SET_ADS': { save('ayb_ads', action.payload); return { ...state, ads: action.payload }; }
    case 'ADD_AD': { const a2 = [...state.ads, action.payload]; save('ayb_ads', a2); return { ...state, ads: a2 }; }
    case 'UPDATE_AD': { const a2 = state.ads.map(a => a.id === action.payload.id ? action.payload : a); save('ayb_ads', a2); return { ...state, ads: a2 }; }
    case 'DELETE_AD': { const a2 = state.ads.filter(a => a.id !== action.payload); save('ayb_ads', a2); return { ...state, ads: a2 }; }
    case 'TOGGLE_AD': { const a2 = state.ads.map(a => a.id === action.payload ? { ...a, active: !a.active } : a); save('ayb_ads', a2); return { ...state, ads: a2 }; }
    case 'SET_CREDENTIALS': { save('ayb_admin_creds', action.payload); return { ...state, adminCredentials: action.payload }; }
    case 'LOGIN': { return { ...state, adminLoggedIn: action.payload }; }
    case 'INCREMENT_PAGE_VIEW': { const pv = state.pageViews + 1; save('ayb_pageviews', pv); return { ...state, pageViews: pv }; }

    // Features
    case 'SET_FEATURES': { save('ayb_features', action.payload); return { ...state, features: action.payload }; }

    // Consultations
    case 'SET_CONSULTATIONS': { save('ayb_consultations', action.payload); return { ...state, consultations: action.payload }; }
    case 'ADD_CONSULTATION': { const nc = [...state.consultations, action.payload]; save('ayb_consultations', nc); return { ...state, consultations: nc }; }
    case 'UPDATE_CONSULTATION': { const nc = state.consultations.map(c => c.id === action.payload.id ? action.payload : c); save('ayb_consultations', nc); return { ...state, consultations: nc }; }
    case 'DELETE_CONSULTATION': { const nc = state.consultations.filter(c => c.id !== action.payload); save('ayb_consultations', nc); return { ...state, consultations: nc }; }

    // Courses
    case 'SET_COURSES': { save('ayb_courses', action.payload); return { ...state, courses: action.payload }; }
    case 'ADD_COURSE': { const nc = [...state.courses, action.payload]; save('ayb_courses', nc); return { ...state, courses: nc }; }
    case 'UPDATE_COURSE': { const nc = state.courses.map(c => c.id === action.payload.id ? action.payload : c); save('ayb_courses', nc); return { ...state, courses: nc }; }
    case 'DELETE_COURSE': { const nc = state.courses.filter(c => c.id !== action.payload); save('ayb_courses', nc); return { ...state, courses: nc }; }
    case 'ADD_LESSON': { const nc2 = state.courses.map(c => c.id === action.payload.courseId ? { ...c, lessons: [...c.lessons, action.payload] } : c); save('ayb_courses', nc2); return { ...state, courses: nc2 }; }
    case 'UPDATE_LESSON': { const nc2 = state.courses.map(c => c.id === action.payload.courseId ? { ...c, lessons: c.lessons.map(l => l.id === action.payload.id ? action.payload : l) } : c); save('ayb_courses', nc2); return { ...state, courses: nc2 }; }
    case 'DELETE_LESSON': { const nc2 = state.courses.map(c => c.id === action.payload.courseId ? { ...c, lessons: c.lessons.filter(l => l.id !== action.payload.lessonId) } : c); save('ayb_courses', nc2); return { ...state, courses: nc2 }; }

    // Services
    case 'SET_SERVICES': { save('ayb_services', action.payload); return { ...state, services: action.payload }; }
    case 'ADD_SERVICE': { const ns = [...state.services, action.payload]; save('ayb_services', ns); return { ...state, services: ns }; }
    case 'UPDATE_SERVICE': { const ns = state.services.map(s => s.id === action.payload.id ? action.payload : s); save('ayb_services', ns); return { ...state, services: ns }; }
    case 'DELETE_SERVICE': { const ns = state.services.filter(s => s.id !== action.payload); save('ayb_services', ns); return { ...state, services: ns }; }
    case 'SET_SERVICE_ORDERS': { save('ayb_service_orders', action.payload); return { ...state, serviceOrders: action.payload }; }
    case 'ADD_SERVICE_ORDER': { const nso = [...state.serviceOrders, action.payload]; save('ayb_service_orders', nso); return { ...state, serviceOrders: nso }; }
    case 'UPDATE_SERVICE_ORDER': { const nso = state.serviceOrders.map(o => o.id === action.payload.id ? action.payload : o); save('ayb_service_orders', nso); return { ...state, serviceOrders: nso }; }
    case 'DELETE_SERVICE_ORDER': { const nso = state.serviceOrders.filter(o => o.id !== action.payload); save('ayb_service_orders', nso); return { ...state, serviceOrders: nso }; }

    // YouTube
    case 'SET_YOUTUBE_VIDEOS': { save('ayb_youtube_videos', action.payload); return { ...state, youtubeVideos: action.payload }; }
    case 'ADD_YOUTUBE_VIDEO': { const nv = [...state.youtubeVideos, action.payload]; save('ayb_youtube_videos', nv); return { ...state, youtubeVideos: nv }; }
    case 'UPDATE_YOUTUBE_VIDEO': { const nv = state.youtubeVideos.map(v => v.id === action.payload.id ? action.payload : v); save('ayb_youtube_videos', nv); return { ...state, youtubeVideos: nv }; }
    case 'DELETE_YOUTUBE_VIDEO': { const nv = state.youtubeVideos.filter(v => v.id !== action.payload); save('ayb_youtube_videos', nv); return { ...state, youtubeVideos: nv }; }

    case 'SET_DYNAMIC_SERVICES': { save('ayb_dynamic_services', action.payload); return { ...state, dynamicServices: action.payload }; }
    case 'ADD_DYNAMIC_SERVICE': { const nd = [...state.dynamicServices, action.payload]; save('ayb_dynamic_services', nd); return { ...state, dynamicServices: nd }; }
    case 'UPDATE_DYNAMIC_SERVICE': { const nd = state.dynamicServices.map(d => d.id === action.payload.id ? action.payload : d); save('ayb_dynamic_services', nd); return { ...state, dynamicServices: nd }; }
    case 'DELETE_DYNAMIC_SERVICE': { const nd = state.dynamicServices.filter(d => d.id !== action.payload); save('ayb_dynamic_services', nd); return { ...state, dynamicServices: nd }; }
    case 'TOGGLE_DYNAMIC_SERVICE': { const nd = state.dynamicServices.map(d => d.id === action.payload ? { ...d, active: !d.active } : d); save('ayb_dynamic_services', nd); return { ...state, dynamicServices: nd }; }
    case 'SET_SUBMISSIONS': { save('ayb_submissions', action.payload); return { ...state, serviceSubmissions: action.payload }; }
    case 'ADD_SUBMISSION': { const ns = [...state.serviceSubmissions, action.payload]; save('ayb_submissions', ns); return { ...state, serviceSubmissions: ns }; }
    case 'UPDATE_SUBMISSION': { const ns = state.serviceSubmissions.map(s => s.id === action.payload.id ? action.payload : s); save('ayb_submissions', ns); return { ...state, serviceSubmissions: ns }; }
    case 'DELETE_SUBMISSION': { const ns = state.serviceSubmissions.filter(s => s.id !== action.payload); save('ayb_submissions', ns); return { ...state, serviceSubmissions: ns }; }
    case 'SET_LANG': { save('ayb_lang', action.payload); return { ...state, lang: action.payload }; }
    case 'TOGGLE_DARKMODE': { const dm = !state.darkMode; save('ayb_darkmode', dm); return { ...state, darkMode: dm }; }
    case 'SET_SECRET_CODE': { save('ayb_secret_code', action.payload); return { ...state, secretCode: action.payload }; }
    case 'RESET_ALL': { localStorage.clear(); window.location.hash = '#/'; window.location.reload(); return initialState; }
    default: return state;
  }
}

const AppContext = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
