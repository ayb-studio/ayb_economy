import { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useParams, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SEOHead from './components/SEOHead';
import AdDisplay from './components/AdDisplay';
import HomePage from './pages/HomePage';
import ArticlePage from './pages/ArticlePage';
import CategoryPage from './pages/CategoryPage';
import AboutPage from './pages/AboutPage';
import LegalPage from './pages/LegalPage';
import AdminDashboard from './pages/AdminDashboard';
import ConsultationPage from './pages/ConsultationPage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import ServicesPage from './pages/ServicesPage';
import YouTubePage from './pages/YouTubePage';
import DynamicServicePage from './pages/DynamicServicePage';
import ServiceBuilderPage from './pages/ServiceBuilderPage';
import LangDarkToggle from './components/LangDarkToggle';


function MainLayout({ children }: { children: React.ReactNode }) {
  const { state } = useApp();
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = state.lang;
  }, [state.darkMode, state.lang]);
  return (
    <div className="min-h-screen flex flex-col">
      <AdDisplay location="header" /><Navbar /><main className="flex-1">{children}</main><Footer /><AdDisplay location="footer" />
      <LangDarkToggle />
    </div>
  );
}

function HomeRoute() {
  const { state, dispatch } = useApp();
  useEffect(() => { dispatch({ type: 'INCREMENT_PAGE_VIEW' }); }, []);
  return <MainLayout><SEOHead pageTitle="الرئيسية" pageDescription={state.settings.siteDescription} /><HomePage /></MainLayout>;
}

function ArticleRoute() {
  const { id } = useParams();
  const { state } = useApp();
  const article = state.articles.find(a => a.id === id && a.status === 'published');
  return <MainLayout><SEOHead article={article} /><ArticlePage /></MainLayout>;
}

function CategoryRoute() {
  const { name } = useParams();
  const { state } = useApp();
  const decodedName = decodeURIComponent(name || '');
  const cat = state.categories.find(c => c.name === decodedName);
  return <MainLayout><SEOHead pageTitle={decodedName} pageDescription={cat?.description || ''} /><CategoryPage /></MainLayout>;
}

function AboutRoute() {
  return <MainLayout><SEOHead pageTitle="من نحن" /><AboutPage /></MainLayout>;
}

function LegalRoute() {
  const { slug } = useParams();
  const { state } = useApp();
  const page = state.legalPages.find(p => p.slug === slug);
  const stripHtml = (html: string) => html?.replace(/<[^>]*>/g, '').substring(0, 160) || '';
  return <MainLayout><SEOHead pageTitle={page?.title || slug || ''} pageDescription={page ? stripHtml(page.content) : ''} /><LegalPage /></MainLayout>;
}

// Feature route wrappers that check feature flags
function FeatureRoute({ feature, children }: { feature: 'consultations' | 'courses' | 'services' | 'youtube'; children: React.ReactNode }) {
  const { state } = useApp();
  if (!state.features[feature]) return <Navigate to="/" replace />;
  return <MainLayout>{children}</MainLayout>;
}

function ConsultationRoute() {
  return <FeatureRoute feature="consultations"><ConsultationPage /></FeatureRoute>;
}

function CoursesRoute() {
  return <FeatureRoute feature="courses"><CoursesPage /></FeatureRoute>;
}

function CourseDetailRoute() {
  return <FeatureRoute feature="courses"><CourseDetailPage /></FeatureRoute>;
}

function ServicesRoute() {
  return <FeatureRoute feature="services"><ServicesPage /></FeatureRoute>;
}

function YouTubeRoute() {
  return <FeatureRoute feature="youtube"><YouTubePage /></FeatureRoute>;
}

function DynamicServiceRoute() {
  return <MainLayout><DynamicServicePage /></MainLayout>;
}

function ServiceBuilderRoute() {
  return <MainLayout><ServiceBuilderPage /></MainLayout>;
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomeRoute />} />
          <Route path="/article/:id" element={<ArticleRoute />} />
          <Route path="/category/:name" element={<CategoryRoute />} />
          <Route path="/about" element={<AboutRoute />} />
          <Route path="/page/:slug" element={<LegalRoute />} />
          <Route path="/consultations" element={<ConsultationRoute />} />
          <Route path="/courses" element={<CoursesRoute />} />
          <Route path="/course/:id" element={<CourseDetailRoute />} />
          <Route path="/services" element={<ServicesRoute />} />
          <Route path="/youtube" element={<YouTubeRoute />} />
          <Route path="/service/:slug" element={<DynamicServiceRoute />} />
          <Route path="/s/:slug" element={<ServiceBuilderRoute />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}
