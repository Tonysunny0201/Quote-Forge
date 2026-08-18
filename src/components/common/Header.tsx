// src/components/common/Header.tsx

import { useDocumentStore } from '../../store/documentStore';
import { exportDocumentToPdf } from '../../lib/pdfExport';

interface HeaderProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header = ({ isDarkMode, onToggleDarkMode }: HeaderProps) => {
  const documentNumber = useDocumentStore((s) => s.document.documentNumber);

  const handleExport = () => {
    exportDocumentToPdf('document-preview-page', documentNumber);
  };

  return (
    <header
      className="flex items-center justify-between px-6 py-3.5 sticky top-0 z-10 bg-[color:var(--qc-surface)] border-b border-[color:var(--qc-border)]"
    >
      <div className="flex items-center gap-2.5">
        <div
          className="w-7 h-7 rounded-md flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
          style={{ backgroundColor: 'var(--qc-accent)' }}
        >
          Q
        </div>
        <span
          className="text-[15px] font-semibold text-[color:var(--qc-text-primary)]"
          style={{ letterSpacing: '-0.01em' }}
        >
          QuoteCraft
        </span>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onToggleDarkMode}
          role="switch"
          aria-checked={isDarkMode}
          aria-label="Toggle dark mode"
          className="relative w-10 h-5.5 rounded-full transition-colors flex-shrink-0"
          style={{
            backgroundColor: isDarkMode ? 'var(--qc-accent)' : 'var(--qc-border-strong)',
            height: 22,
          }}
        >
          <span
            className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform"
            style={{
              transform: isDarkMode ? 'translateX(20px)' : 'translateX(2px)',
            }}
          />
        </button>
        <button
          type="button"
          onClick={handleExport}
          className="px-4 py-2 text-[13px] font-semibold text-white rounded-lg transition-colors"
          style={{ backgroundColor: 'var(--qc-accent)' }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--qc-accent-hover)')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--qc-accent)')}
        >
          Export PDF
        </button>
      </div>
    </header>
  );
};
