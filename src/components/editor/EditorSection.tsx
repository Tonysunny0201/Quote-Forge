// src/components/editor/EditorSection.tsx

import { useState, type ReactNode } from 'react';

interface EditorSectionProps {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export const EditorSection = ({
  title,
  defaultOpen = true,
  children,
}: EditorSectionProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div
      className="mb-4 rounded-xl overflow-hidden transition-shadow bg-[color:var(--qc-surface)] border border-[color:var(--qc-border)]"
      style={{
        boxShadow: isOpen
          ? '0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)'
          : 'none',
      }}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center gap-3 px-5 py-4 text-left"
      >
        <span
          className="w-1 h-4 rounded-full transition-colors flex-shrink-0"
          style={{
            backgroundColor: isOpen ? 'var(--qc-accent)' : 'var(--qc-border-strong)',
          }}
        />
        <span
          className="flex-1 text-[13px] font-semibold uppercase text-[color:var(--qc-text-primary)]"
          style={{ letterSpacing: '0.06em' }}
        >
          {title}
        </span>
        <svg
          className="w-4 h-4 transition-transform duration-200 flex-shrink-0 text-[color:var(--qc-text-muted)]"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {isOpen && (
        <div className="px-5 pb-5 pt-1 border-t border-[color:var(--qc-border)]">
          <div className="pt-4">{children}</div>
        </div>
      )}
    </div>
  );
};

interface FieldProps {
  label: string;
  error?: string;
  children: ReactNode;
}

export const Field = ({ label, error, children }: FieldProps) => (
  <div className="mb-4">
    <label
      className="block text-[11px] font-semibold uppercase mb-1.5 text-[color:var(--qc-text-muted)]"
      style={{ letterSpacing: '0.06em' }}
    >
      {label}
    </label>
    {children}
    {error && <p className="text-xs mt-1.5 text-[#DC5B5B]">{error}</p>}
  </div>
);

export const inputClass =
  'w-full rounded-lg px-3.5 py-2.5 text-[14px] outline-none transition-all ' +
  'bg-[color:var(--qc-bg)] border border-[color:var(--qc-border-strong)] ' +
  'text-[color:var(--qc-text-primary)] placeholder:text-[color:var(--qc-text-muted)] ' +
  'focus:ring-2 focus:ring-[color:var(--qc-accent)]/30 focus:border-[color:var(--qc-accent)] ' +
  'disabled:opacity-50 disabled:cursor-not-allowed';
