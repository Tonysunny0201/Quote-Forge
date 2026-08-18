// src/components/common/TemplatePicker.tsx

import { useState, useRef, useEffect } from 'react';
import { useDocumentStore } from '../../store/documentStore';
import type { BrandingSettings } from '../../types/document';

const TEMPLATES: Array<{
  id: BrandingSettings['templateId'];
  label: string;
  description: string;
}> = [
  { id: 'minimal', label: 'Minimal', description: 'Clean, spacious, no watermark' },
  { id: 'modern', label: 'Modern', description: 'Bold header, shaded table' },
  { id: 'corporate', label: 'Corporate', description: 'Formal, bordered, banner header' },
];

export const TemplatePicker = () => {
  const templateId = useDocumentStore((s) => s.document.branding.templateId);
  const setTemplate = useDocumentStore((s) => s.setTemplate);
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const current = TEMPLATES.find((t) => t.id === templateId);

  return (
    <div className="relative hidden sm:block" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium rounded-lg border border-[color:var(--qc-border-strong)] text-[color:var(--qc-text-primary)] hover:bg-[color:var(--qc-bg)]"
      >
        {current?.label ?? 'Template'}
        <svg
          className="w-3.5 h-3.5 transition-transform"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-56 rounded-xl overflow-hidden z-20 bg-[color:var(--qc-surface)] border border-[color:var(--qc-border)]"
          style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 12px 32px rgba(0,0,0,0.08)' }}
        >
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTemplate(t.id);
                setIsOpen(false);
              }}
              className="w-full text-left px-4 py-3 flex items-start gap-2.5 hover:bg-[color:var(--qc-bg)] transition-colors"
            >
              <span
                className="w-4 h-4 mt-0.5 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                style={{
                  borderColor: t.id === templateId ? 'var(--qc-accent)' : 'var(--qc-border-strong)',
                }}
              >
                {t.id === templateId && (
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: 'var(--qc-accent)' }}
                  />
                )}
              </span>
              <span>
                <span className="block text-[13px] font-semibold text-[color:var(--qc-text-primary)]">
                  {t.label}
                </span>
                <span className="block text-[12px] text-[color:var(--qc-text-secondary)] mt-0.5">
                  {t.description}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
