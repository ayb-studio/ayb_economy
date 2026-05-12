import { useApp } from '../context/AppContext';
import { Moon, Sun } from 'lucide-react';

export default function LangDarkToggle() {
  const { state, dispatch } = useApp();

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <button
        onClick={() => dispatch({ type: 'TOGGLE_DARKMODE' })}
        className={`w-11 h-11 rounded-full flex items-center justify-center shadow-lg transition-all ${
          state.darkMode ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-white text-gray-700 hover:bg-gray-100'
        }`}
        title={state.darkMode ? 'الوضع العادي' : 'الوضع الليلي'}
      >
        {state.darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </div>
  );
}
