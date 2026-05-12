import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Send, CheckCircle } from 'lucide-react';

export default function ConsultationPage() {
  const { state, dispatch } = useApp();
  const th = state.theme.themes[state.theme.currentTheme];
  const [name, setName] = useState(''); const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(''); const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: 'ADD_CONSULTATION', payload: { id: Date.now().toString(), name, email, topic, message, status: 'new', date: new Date().toISOString().split('T')[0] } });
    setName(''); setEmail(''); setTopic(''); setMessage(''); setSent(true);
  };

  if (sent) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center bg-white rounded-3xl p-10 shadow-xl max-w-md mx-4">
        <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
        <h2 className="text-2xl font-black text-gray-900 mb-2">تم إرسال طلبك!</h2>
        <p className="text-gray-500">سنراجع طلبك ونتواصل معك قريباً</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-gray-900 mb-2">💬 طلب استشارة</h1>
          <p className="text-gray-500">املأ النموذج أدناه وسنتواصل معك</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-lg border space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-bold mb-1.5">الاسم *</label><input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm" /></div>
            <div><label className="block text-sm font-bold mb-1.5">البريد *</label><input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm" /></div>
          </div>
          <div><label className="block text-sm font-bold mb-1.5">الموضوع *</label><input type="text" required value={topic} onChange={e => setTopic(e.target.value)} className="w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm" /></div>
          <div><label className="block text-sm font-bold mb-1.5">الرسالة *</label><textarea required value={message} onChange={e => setMessage(e.target.value)} rows={5} className="w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm resize-none" /></div>
          <button type="submit" className={`w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r ${th.gradientClass} text-white font-bold rounded-xl hover:opacity-90 shadow-lg`}><Send size={18} /> إرسال الطلب</button>
        </form>
      </div>
    </div>
  );
}
