@import "tailwindcss";

@theme {
  --font-cairo: 'Cairo', sans-serif;
  --color-primary: #e11d48;
  --color-primary-dark: #be123c;
  --color-primary-light: #fecdd3;
  --color-accent: #f97316;
  --color-dark: #0f172a;
  --color-dark-2: #1e293b;
  --color-dark-3: #334155;
}

* {
  font-family: 'Cairo', sans-serif;
  scroll-behavior: smooth;
}

body {
  background-color: #f8fafc;
}

html.dark body {
  background-color: #0f172a;
}

html.dark .bg-white {
  background-color: #1e293b !important;
}

html.dark .bg-gray-50 {
  background-color: #1e293b !important;
}

html.dark .bg-gray-100 {
  background-color: #334155 !important;
}

html.dark .text-gray-900 {
  color: #f1f5f9 !important;
}

html.dark .text-gray-800 {
  color: #e2e8f0 !important;
}

html.dark .text-gray-700 {
  color: #cbd5e1 !important;
}

html.dark .text-gray-600 {
  color: #94a3b8 !important;
}

html.dark .text-gray-500 {
  color: #94a3b8 !important;
}

html.dark .text-gray-400 {
  color: #94a3b8 !important;
}

html.dark .border-gray-100 {
  border-color: #334155 !important;
}

html.dark .border-gray-200 {
  border-color: #334155 !important;
}

html.dark .bg-slate-900 {
  background-color: #020617 !important;
}

html.dark .bg-slate-800 {
  background-color: #0f172a !important;
}

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
  background: #94a3b8;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #64748b;
}

html.dark ::-webkit-scrollbar-track {
  background: #1e293b;
}

html.dark ::-webkit-scrollbar-thumb {
  background: #475569;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fadeIn {
  animation: fadeIn 0.5s ease-out forwards;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateX(30px); }
  to { opacity: 1; transform: translateX(0); }
}

.animate-slideIn {
  animation: slideIn 0.4s ease-out forwards;
}
