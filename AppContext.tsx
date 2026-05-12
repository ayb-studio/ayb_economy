import { useState, useRef, useEffect, useCallback } from 'react';
import { Image, Link2, Video, Bold, Heading1, Heading2, List, Palette, X, Type, Code2, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

const FONTS = [
  { label: 'الافتراضي', value: 'Cairo, sans-serif' },
  { label: 'نسخ', value: '"Noto Naskh Arabic", serif' },
  { label: 'كوفي', value: '"Reem Kufi", sans-serif' },
  { label: 'عصري', value: '"Tajawal", sans-serif' },
  { label: 'Monospace', value: 'monospace' },
];

export default function RichTextEditor({ value, onChange }: { value: string; onChange: (val: string) => void }) {
  const [mode, setMode] = useState<'visual' | 'html'>('visual');
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [showVideoInput, setShowVideoInput] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showFontPicker, setShowFontPicker] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoTitle, setVideoTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imageTitle, setImageTitle] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const lastSentHTML = useRef(value);
  const savedRange = useRef<Range | null>(null);

  // Init visual editor
  useEffect(() => {
    if (mode === 'visual' && visualRef.current) {
      const el = visualRef.current;
      if (el.innerHTML !== value) {
        el.innerHTML = value || '';
        lastSentHTML.current = value || '';
      }
    }
  }, [mode]);

  const emitChange = useCallback(() => {
    if (!visualRef.current) return;
    const html = visualRef.current.innerHTML;
    if (html !== lastSentHTML.current) {
      lastSentHTML.current = html;
      onChange(html);
    }
  }, [onChange]);

  const handleVisualInput = useCallback(() => {
    emitChange();
  }, [emitChange]);

  const switchToVisual = () => { setMode('visual'); };

  const switchToHTML = () => {
    if (visualRef.current) {
      const html = visualRef.current.innerHTML;
      lastSentHTML.current = html;
      onChange(html);
    }
    setMode('html');
  };

  // ─── Save cursor BEFORE opening any input panel ───
  const saveSelection = () => {
    const el = visualRef.current;
    if (!el) return;
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && el.contains(sel.anchorNode)) {
      savedRange.current = sel.getRangeAt(0).cloneRange();
    }
  };

  // ─── Restore saved range & focus editor ───
  const restoreSelection = (): boolean => {
    const el = visualRef.current;
    if (!el || !savedRange.current) {
      el?.focus();
      return false;
    }
    el.focus();
    const sel = window.getSelection();
    if (sel) {
      sel.removeAllRanges();
      sel.addRange(savedRange.current);
      return true;
    }
    return false;
  };

  // ─── Insert HTML at saved cursor ───
  const insertHTML = (html: string) => {
    restoreSelection();
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      if (visualRef.current?.contains(range.commonAncestorContainer)) {
        range.deleteContents();
        const fragment = range.createContextualFragment(html);
        range.insertNode(fragment);
        range.collapse(false);
        sel.removeAllRanges();
        sel.addRange(range);
        savedRange.current = range.cloneRange();
        emitChange();
        return;
      }
    }
    // fallback
    if (visualRef.current) {
      visualRef.current.innerHTML += html;
      emitChange();
    }
  };

  // ─── Link ───
  const openLinkForm = () => { saveSelection(); setShowLinkInput(true); setLinkUrl(''); setLinkText(''); };
  const insertLinkVisual = () => {
    if (!linkUrl) return;
    setShowLinkInput(false);
    insertHTML(`<a href="${linkUrl}" target="_blank" rel="noopener" style="color:#2563eb;text-decoration:underline">${linkText || linkUrl}</a>`);
    setLinkUrl(''); setLinkText('');
  };

  // ─── Video ───
  const openVideoForm = () => { saveSelection(); setShowVideoInput(true); setVideoUrl(''); setVideoTitle(''); };
  const insertVideoVisual = () => {
    if (!videoUrl) return;
    setShowVideoInput(false);
    const ytMatch = videoUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([\w-]{11})/);
    const titleHTML = videoTitle.trim() ? `<p style="font-weight:700;margin:0.5rem 0 0.3rem;color:#111827;font-size:1.05rem">🎬 ${videoTitle}</p>` : '';
    const html = ytMatch
      ? `<div style="margin:1.5rem 0">${titleHTML}<div class="video-wrapper" style="position:relative;padding-bottom:56.25%;height:0;margin:0.3rem 0 0 0;border-radius:1rem;overflow:hidden"><iframe src="https://www.youtube.com/embed/${ytMatch[1]}" frameborder="0" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border-radius:1rem;border:none"></iframe></div></div>`
      : `<p><a href="${videoUrl}" target="_blank">🎬 ${videoTitle || 'رابط الفيديو'}</a></p>`;
    insertHTML(html);
    setVideoUrl(''); setVideoTitle('');
  };

  // ─── Image ───
  const openImagePicker = () => { saveSelection(); fileInputRef.current?.click(); };
  const insertImageVisual = () => {
    if (!selectedFile) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      insertHTML(`<img src="${e.target?.result}" alt="${imageTitle || 'صورة'}" style="max-width:100%;border-radius:1rem;margin:1rem 0;border:1px solid #e5e7eb" />`);
      setSelectedFile(null); setImageTitle('');
    };
    reader.readAsDataURL(selectedFile);
  };

  // ─── execCommand wrappers (for inline formatting) ───
  const exec = (command: string, value?: string) => {
    visualRef.current?.focus();
    document.execCommand(command, false, value);
    emitChange();
  };

  // ─── HTML mode ───
  const htmlInsertTag = (open: string, close: string) => {
    const ta = textareaRef.current; if (!ta) return;
    const s = ta.selectionStart, e = ta.selectionEnd;
    const sel = value.substring(s, e);
    const rep = open + (sel || '') + close;
    onChange(value.substring(0, s) + rep + value.substring(e));
    setTimeout(() => { ta.focus(); ta.setSelectionRange(s + rep.length, s + rep.length); }, 0);
  };

  const htmlInsertLink = () => {
    const ta = textareaRef.current; if (!ta) return;
    const s = ta.selectionStart, e = ta.selectionEnd;
    const sel = value.substring(s, e) || linkText || linkUrl;
    onChange(value.substring(0, s) + `<a href="${linkUrl}" target="_blank" rel="noopener">${sel}</a>` + value.substring(e));
    setShowLinkInput(false); setLinkUrl(''); setLinkText('');
  };

  const htmlInsertVideo = () => {
    const ta = textareaRef.current; if (!ta) return;
    const ytMatch = videoUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([\w-]{11})/);
    const rep = ytMatch
      ? `\n<div class="video-wrapper"><iframe src="https://www.youtube.com/embed/${ytMatch[1]}" frameborder="0" allowfullscreen></iframe></div>\n`
      : `\n<p><a href="${videoUrl}" target="_blank">🎬 رابط الفيديو</a></p>\n`;
    const s = ta.selectionStart;
    onChange(value.substring(0, s) + rep + value.substring(s));
    setShowVideoInput(false); setVideoUrl('');
  };

  const htmlInsertImage = () => {
    if (!selectedFile) return;
    const ta = textareaRef.current; if (!ta) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const s = ta.selectionStart;
      onChange(value.substring(0, s) + `\n<img src="${e.target?.result}" alt="${imageTitle || 'صورة'}" class="article-image" />\n` + value.substring(s));
      setSelectedFile(null); setImageTitle('');
    };
    reader.readAsDataURL(selectedFile);
  };

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 p-2 bg-gray-100 border border-gray-200 rounded-xl sticky top-0 z-10">
        <div className="flex bg-white rounded-lg border border-gray-200 overflow-hidden mr-2">
          <button onClick={switchToVisual} className={`px-3 py-2 text-xs font-bold transition-all ${mode === 'visual' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}>
            👁️ مرئي
          </button>
          <button onClick={switchToHTML} className={`px-3 py-2 text-xs font-bold transition-all ${mode === 'html' ? 'bg-gray-800 text-white' : 'text-gray-600 hover:bg-gray-50'}`}>
            <Code2 size={14} className="inline mr-1" />HTML
          </button>
        </div>

        {mode === 'visual' && (<>
          <div className="w-px h-8 bg-gray-300 mx-1" />
          <button type="button" onClick={() => exec('formatBlock', 'h2')} title="عنوان رئيسي" className="p-2 rounded-lg hover:bg-white text-gray-700"><Heading1 size={16} /></button>
          <button type="button" onClick={() => exec('formatBlock', 'h3')} title="عنوان فرعي" className="p-2 rounded-lg hover:bg-white text-gray-700"><Heading2 size={16} /></button>
          <button type="button" onClick={() => exec('bold')} title="عريض" className="p-2 rounded-lg hover:bg-white text-gray-700"><Bold size={16} /></button>
          <button type="button" onClick={() => exec('formatBlock', 'p')} title="فقرة" className="p-2 rounded-lg hover:bg-white text-gray-700"><AlignRight size={16} /></button>
          <button type="button" onClick={() => exec('insertUnorderedList')} title="قائمة" className="p-2 rounded-lg hover:bg-white text-gray-700"><List size={16} /></button>
          <div className="w-px h-8 bg-gray-300 mx-1" />
          <button type="button" onClick={() => exec('justifyRight')} title="محاذاة يمين" className="p-2 rounded-lg hover:bg-white text-gray-700"><AlignRight size={16} /></button>
          <button type="button" onClick={() => exec('justifyCenter')} title="توسيط" className="p-2 rounded-lg hover:bg-white text-gray-700"><AlignCenter size={16} /></button>
          <button type="button" onClick={() => exec('justifyLeft')} title="محاذاة يسار" className="p-2 rounded-lg hover:bg-white text-gray-700"><AlignLeft size={16} /></button>
          <div className="w-px h-8 bg-gray-300 mx-1" />
          <button type="button" onClick={() => { saveSelection(); setShowFontPicker(!showFontPicker); }} title="الخط" className="p-2 rounded-lg hover:bg-white text-gray-700"><Type size={16} /></button>
          <button type="button" onClick={() => { saveSelection(); setShowColorPicker(!showColorPicker); }} title="لون" className="p-2 rounded-lg hover:bg-white text-gray-700"><Palette size={16} /></button>
          <div className="w-px h-8 bg-gray-300 mx-1" />
        </>)}

        {mode === 'html' && (<>
          <div className="w-px h-8 bg-gray-300 mx-1" />
          <button type="button" onClick={() => htmlInsertTag('<h2>', '</h2>')} className="p-2 rounded-lg hover:bg-white text-gray-700 text-xs font-mono">H2</button>
          <button type="button" onClick={() => htmlInsertTag('<h3>', '</h3>')} className="p-2 rounded-lg hover:bg-white text-gray-700 text-xs font-mono">H3</button>
          <button type="button" onClick={() => htmlInsertTag('<strong>', '</strong>')} className="p-2 rounded-lg hover:bg-white text-gray-700 text-xs font-mono">B</button>
          <button type="button" onClick={() => htmlInsertTag('<p>', '</p>')} className="p-2 rounded-lg hover:bg-white text-gray-700 text-xs font-mono">P</button>
          <button type="button" onClick={() => htmlInsertTag('<li>', '</li>')} className="p-2 rounded-lg hover:bg-white text-gray-700 text-xs font-mono">LI</button>
          <div className="w-px h-8 bg-gray-300 mx-1" />
        </>)}

        <button type="button" onClick={mode === 'visual' ? openLinkForm : (() => { setShowLinkInput(true); setLinkUrl(''); setLinkText(''); })} title="رابط" className="p-2 rounded-lg hover:bg-white text-blue-600"><Link2 size={16} /></button>
        <button type="button" onClick={mode === 'visual' ? openImagePicker : (() => fileInputRef.current?.click())} title="صورة" className="p-2 rounded-lg hover:bg-white text-rose-600"><Image size={16} /></button>
        <button type="button" onClick={mode === 'visual' ? openVideoForm : (() => { setShowVideoInput(true); setVideoUrl(''); })} title="فيديو" className="p-2 rounded-lg hover:bg-white text-purple-600"><Video size={16} /></button>
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) setSelectedFile(f); }} />
      </div>

      {/* Font picker */}
      {showFontPicker && (
        <div className="p-3 bg-white border rounded-xl flex items-center gap-2 flex-wrap shadow-sm">
          {FONTS.map(f => (
            <button key={f.value} type="button" onClick={() => { setShowFontPicker(false); restoreSelection(); exec('fontName', f.value); }}
              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs font-medium" style={{ fontFamily: f.value }}>{f.label}</button>
          ))}
          <button type="button" onClick={() => setShowFontPicker(false)} className="p-1 text-gray-400"><X size={16} /></button>
        </div>
      )}

      {/* Color picker */}
      {showColorPicker && (
        <div className="p-3 bg-white border rounded-xl flex items-center gap-2 flex-wrap shadow-sm">
          {['#000000','#e11d48','#f97316','#eab308','#22c55e','#06b6d4','#3b82f6','#8b5cf6','#ec4899','#6b7280','#111827','#ffffff'].map(c => (
            <button key={c} type="button" onClick={() => { setShowColorPicker(false); restoreSelection(); exec('foreColor', c); }}
              className="w-8 h-8 rounded-lg border-2 border-gray-200 hover:scale-110 transition-all" style={{ backgroundColor: c }} />
          ))}
          <button type="button" onClick={() => setShowColorPicker(false)} className="p-1 text-gray-400"><X size={16} /></button>
        </div>
      )}

      {/* Link input */}
      {showLinkInput && (
        <div className="p-3 bg-white border-2 border-blue-200 rounded-xl flex flex-wrap items-center gap-2 shadow-sm">
          <input type="url" value={linkUrl} onChange={e => setLinkUrl(e.target.value)} placeholder="https://..." className="flex-1 min-w-[180px] px-3 py-2 bg-gray-50 border rounded-lg text-sm" autoFocus />
          <input type="text" value={linkText} onChange={e => setLinkText(e.target.value)} placeholder="نص الرابط" className="w-36 px-3 py-2 bg-gray-50 border rounded-lg text-sm" />
          <button type="button" onClick={mode === 'visual' ? insertLinkVisual : htmlInsertLink} className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg">إدراج</button>
          <button type="button" onClick={() => setShowLinkInput(false)} className="p-2 text-gray-400"><X size={16} /></button>
        </div>
      )}

      {/* Video input */}
      {showVideoInput && (
        <div className="p-4 bg-white border-2 border-purple-200 rounded-xl space-y-3 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-purple-700">🎬 إدراج فيديو YouTube</span>
          </div>
          <input type="url" value={videoUrl} onChange={e => setVideoUrl(e.target.value)} placeholder="https://youtube.com/watch?v=... أو https://youtu.be/..." className="w-full px-3 py-2.5 bg-gray-50 border rounded-lg text-sm" autoFocus />
          <input type="text" value={videoTitle} onChange={e => setVideoTitle(e.target.value)} placeholder="عنوان الفيديو (اختياري)" className="w-full px-3 py-2.5 bg-gray-50 border rounded-lg text-sm" />
          <div className="flex gap-2">
            <button type="button" onClick={mode === 'visual' ? insertVideoVisual : htmlInsertVideo} className="px-5 py-2.5 bg-purple-600 text-white text-sm font-bold rounded-lg hover:bg-purple-700 transition-all shadow-sm">إدراج الفيديو</button>
            <button type="button" onClick={() => setShowVideoInput(false)} className="px-4 py-2.5 bg-gray-100 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-200">إلغاء</button>
          </div>
          <p className="text-xs text-gray-400">الصق رابط فيديو YouTube وسيتحول تلقائياً إلى مشغل مدمج</p>
        </div>
      )}

      {/* Image upload */}
      {selectedFile && (
        <div className="p-3 bg-white border-2 border-rose-200 rounded-xl flex flex-wrap items-center gap-2 shadow-sm">
          <span className="text-xs font-medium text-rose-600">🖼️ {selectedFile.name}</span>
          <input type="text" value={imageTitle} onChange={e => setImageTitle(e.target.value)} placeholder="وصف الصورة" className="flex-1 min-w-[150px] px-3 py-2 bg-gray-50 border rounded-lg text-sm" />
          <button type="button" onClick={mode === 'visual' ? insertImageVisual : htmlInsertImage} className="px-4 py-2 bg-rose-600 text-white text-sm font-bold rounded-lg">إدراج</button>
          <button type="button" onClick={() => setSelectedFile(null)} className="p-2 text-gray-400"><X size={16} /></button>
        </div>
      )}

      {/* ─── Visual Editor ─── */}
      {mode === 'visual' && (
        <div
          ref={visualRef}
          contentEditable
          suppressContentEditableWarning
          onInput={handleVisualInput}
          onBlur={handleVisualInput}
          className="w-full min-h-[300px] px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 text-sm leading-relaxed"
          style={{ fontFamily: 'Cairo, sans-serif' }}
          data-placeholder="اكتب المحتوى هنا..."
        />
      )}

      {/* ─── HTML Editor ─── */}
      {mode === 'html' && (
        <textarea
          ref={textareaRef}
          value={value}
          onChange={e => onChange(e.target.value)}
          rows={18}
          className="w-full px-4 py-3 bg-gray-900 text-green-400 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm font-mono leading-relaxed resize-y"
          placeholder="اكتب HTML هنا..."
        />
      )}

      {/* Preview */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <h4 className="text-xs font-bold text-gray-400 mb-3 uppercase flex items-center gap-2">👁️ معاينة</h4>
        <div ref={previewRef} className="prose prose-sm max-w-none rtl" dangerouslySetInnerHTML={{ __html: value || '<p class="text-gray-300 italic">✍️ اكتب شيئاً...</p>' }} />
      </div>

      <style>{`
        .prose h2 { font-size: 1.6rem; font-weight: 800; margin-top: 1.5rem; margin-bottom: 0.75rem; color: #111827; line-height: 1.3; border-bottom: 2px solid #f1f5f9; padding-bottom: 0.5rem; }
        .prose h3 { font-size: 1.3rem; font-weight: 700; margin-top: 1.25rem; margin-bottom: 0.5rem; color: #1f2937; line-height: 1.4; }
        .prose p { margin-bottom: 0.75rem; line-height: 1.9; color: #4b5563; }
        .prose strong { font-weight: 700; color: #111827; }
        .prose ul, .prose ol { padding-right: 1.8rem; margin-bottom: 0.75rem; }
        .prose li { margin-bottom: 0.25rem; color: #4b5563; line-height: 1.8; }
        .prose a { color: #2563eb; text-decoration: underline; }
        .prose img, .prose .article-image { max-width: 100% !important; border-radius: 1rem; margin: 1rem 0; border: 1px solid #e5e7eb; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
        .prose .video-wrapper { position: relative; padding-bottom: 56.25%; height: 0; margin: 1.5rem 0; border-radius: 1rem; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
        .prose .video-wrapper iframe { position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 1rem; border: none; }
        [contenteditable]:empty:before { content: attr(data-placeholder); color: #9ca3af; }
        [contenteditable]:focus { outline: none; }
      `}</style>
    </div>
  );
}
