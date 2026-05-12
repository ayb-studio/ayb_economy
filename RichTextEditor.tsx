import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Lock, User, Eye, EyeOff, X } from 'lucide-react';

export default function LoginModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const th = state.theme.themes[state.theme.currentTheme];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('الرجاء إدخال اسم المستخدم وكلمة المرور');
      return;
    }
    if (username === state.adminCredentials.username && password === state.adminCredentials.password) {
      dispatch({ type: 'LOGIN', payload: true });
      setError('');
      onClose();
      window.location.hash = '#/admin';
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl p-8 relative">
        <button onClick={onClose} className="absolute top-4 left-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${th.gradientClass} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
            <Shield size={32} className="text-white" />
          </div>
          <h3 className="text-xl font-black text-gray-900">الدخول للوحة التحكم</h3>
          <p className="text-sm text-gray-500 mt-1">أدخل بياناتك للمتابعة</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-center">
              <p className="text-red-600 text-sm font-medium">{error}</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">اسم المستخدم</label>
            <div className="relative">
              <User size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <input
                type="text"
                value={username}
                onChange={e => { setUsername(e.target.value); setError(''); }}
                className="w-full pr-9 pl-4 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-rose-400 text-sm"
                placeholder="أدخل اسم المستخدم"
                autoFocus
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">كلمة المرور</label>
            <div className="relative">
              <Lock size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
                className="w-full pr-9 pl-10 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-rose-400 text-sm"
                placeholder="أدخل كلمة المرور"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600" tabIndex={-1}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" className={`w-full py-3 bg-gradient-to-r ${th.gradientClass} text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-lg`}>
            دخول إلى لوحة التحكم
          </button>
        </form>
      </div>
    </div>
  );
}
