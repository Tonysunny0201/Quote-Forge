// src/components/common/Header.tsx

import { useDocumentStore } from '../../store/documentStore';
import { exportDocumentToPdf } from '../../lib/pdfExport';
import { TemplatePicker } from './TemplatePicker';


interface HeaderProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header = ({ isDarkMode, onToggleDarkMode }: HeaderProps) => {
  const documentNumber = useDocumentStore((s) => s.document.documentNumber);
  const documentType = useDocumentStore((s) => s.document.documentType);

  const handleExport = () => {
    exportDocumentToPdf('document-preview-page', documentNumber);
  };

  return (
    <header className="flex items-center justify-between px-6 py-3.5 sticky top-0 z-10 bg-[color:var(--qc-header-bg)] border-b border-[color:var(--qc-border)]">
      <div className="flex items-center gap-8">
        <span
          className="text-[17px] font-bold text-[color:var(--qc-accent)]"
          style={{ letterSpacing: '-0.02em' }}
        >
          QuoteCraft
        </span>
        <nav className="flex items-center gap-6">
          <button
            type="button"
            className={`relative text-[14px] font-semibold cursor-pointer ${documentType === 'quotation'
              ? 'text-[var(--qc-accent)]'
              : 'text-[var(--qc-text-muted)]'
              }`}
          >
            Quotation

            {documentType === 'quotation' && (
              <span className="absolute left-0 right-0 -bottom-2 h-[2px] rounded-full bg-[var(--qc-accent)]" />
            )}
          </button>

          <button
            type="button"
            className={`relative text-[14px] font-semibold cursor-pointer ${documentType === 'proposal'
              ? 'text-[var(--qc-accent)]'
              : 'text-[var(--qc-text-muted)]'
              }`}
          >
            Proposal

            {documentType === 'proposal' && (
              <span className="absolute left-0 right-0 -bottom-2 h-[2px] rounded-full bg-[var(--qc-accent)]" />
            )}
          </button>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1.5 text-[13px] text-[color:var(--qc-text-secondary)]">
          <svg className="w-4 h-4 text-[color:var(--qc-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Changes saved locally
        </div>

        <TemplatePicker />
        {/* <button
          type="button"
          className="hidden sm:block px-3.5 py-2 text-[13px] font-medium rounded-lg border border-[color:var(--qc-border-strong)] text-[color:var(--qc-text-primary)] hover:bg-[color:var(--qc-bg)] cursor-pointer"
        >
          Template picker
        </button> */}

        <button
          type="button"
          onClick={onToggleDarkMode}
          aria-label="Toggle dark mode"
          className="w-9 h-9 flex items-center justify-center rounded-lg border border-[color:var(--qc-border-strong)] text-[color:var(--qc-text-secondary)] hover:bg-[color:var(--qc-bg)] cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isDarkMode ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            )}
          </svg>
        </button>

        <button
          type="button"
          onClick={handleExport}
          className="px-4 py-2 text-[13px] font-semibold text-white rounded-lg transition-colors cursor-pointer"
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
