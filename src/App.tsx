// src/App.tsx

import { useEffect, useState } from 'react';
import { Header } from './components/common/Header';
import { EditorPanel } from './components/editor/EditorPanel';
import { DocumentPreview } from './components/preview/DocumentPreview';

const DARK_MODE_KEY = 'quotecraft-dark-mode';

function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(DARK_MODE_KEY) === 'true';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(DARK_MODE_KEY, String(isDarkMode));
  }, [isDarkMode]);

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      <Header
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
      />
      <div className="flex-1 flex overflow-hidden">
        {/* Left pane: editor form, 30% */}
        <div className="w-full md:w-2/5 border-r border-gray-200 dark:border-gray-800 overflow-hidden">
          <EditorPanel />
        </div>
        {/* Right pane: live preview, 60% — hidden on small screens for now,
            stacked mobile layout is a follow-up pass */}
        <div className="hidden md:block md:w-3/5 overflow-hidden">
          <DocumentPreview />
        </div>
      </div>
    </div>
  );
}

export default App;
