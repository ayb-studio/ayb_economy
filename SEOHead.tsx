import { Link } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { state } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const th = state.theme.themes[state.theme.currentTheme];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchText) window.location.hash = '#/?search=' + encodeURIComponent(searchText);
    else window.location.hash = '#/';
  };

  const navLinks = [
    { label: 'الرئيسية', path: '/' },
    { label: 'الربح من يوتيوب', path: '/category/' + encodeURIComponent('الربح من يوتيوب') },
    { label: 'تحرير الفيديو', path: '/category/' + encodeURIComponent('تحرير الفيديو') },
    { label: 'البراند الشخصي', path: '/category/' + encodeURIComponent('البراند الشخصي') },
    { label: 'الذكاء الاصطناعي', path: '/category/' + encodeURIComponent('الذكاء الاصطناعي') },
    { label: 'من نحن', path: '/about' },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className={`w-10 h-10 bg-gradient-to-br ${th.gradientClass} rounded-xl flex items-center justify-center shadow-lg`}>
              <span className="text-white font-black text-lg">A</span>
            </div>
            <div className="hidden sm:block">
              <span className={`text-xl font-black bg-gradient-to-r ${th.gradientClass} bg-clip-text text-transparent`}>
                {state.settings.siteName}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link key={link.path} to={link.path} className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-all">
                {link.label}
              </Link>
            ))}
          </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input type="text" value={searchText} onChange={e => setSearchText(e.target.value)}
                  placeholder="ابحث في المقالات..." className="w-48 sm:w-64 px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400" autoFocus />
                <button type="submit" className="p-2 text-gray-500 hover:text-rose-600"><Search size={18} /></button>
                <button type="button" onClick={() => setSearchOpen(false)} className="p-2 text-gray-500"><X size={18} /></button>
              </form>
            ) : (
              <button onClick={() => setSearchOpen(true)} className="p-2 text-gray-500 hover:text-rose-600 rounded-lg hover:bg-rose-50">
                <Search size={20} />
              </button>
            )}
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 text-gray-500 rounded-lg">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 animate-fadeIn">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map(link => (
                <Link key={link.path} to={link.path} onClick={() => setMenuOpen(false)} className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg">
                  {link.label}
                </Link>
              ))}
            </div>
        </div>
      )}
    </nav>
  );
}
