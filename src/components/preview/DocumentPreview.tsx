// src/components/preview/DocumentPreview.tsx

import { useDocumentStore } from '../../store/documentStore';
import { calculatePricingTotals, formatCurrency } from '../../lib/calculations';

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

export const DocumentPreview = () => {
  const document = useDocumentStore((s) => s.document);
  const business = useDocumentStore((s) => s.getBusinessDetailsBlock());
  const client = useDocumentStore((s) => s.getClientDetailsBlock());
  const pricing = useDocumentStore((s) => s.getPricingTableBlock());
  const notes = useDocumentStore((s) => s.getNotesBlock());

  const totals = pricing
    ? calculatePricingTotals(pricing)
    : { subtotal: 0, discountAmount: 0, taxAmount: 0, grandTotal: 0 };

  const accent = document.branding.primaryColor;

  return (
    <div
      className="h-full overflow-auto flex flex-col items-center py-8"
      style={{ backgroundColor: 'var(--qc-bg)' }}
    >
      <div
        className="flex items-center gap-1.5 mb-4 px-3 py-1.5 rounded-full text-[12px] font-medium"
        style={{
          backgroundColor: 'var(--qc-accent-tint)',
          color: 'var(--qc-accent-text)',
        }}
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
        Saved locally
      </div>

      <div
        id="document-preview-page"
        className="bg-white text-[#201F1C]"
        style={{
          width: A4_WIDTH,
          minHeight: A4_HEIGHT,
          padding: 64,
          fontFamily: document.branding.fontFamily,
          boxShadow:
            '0 1px 1px rgba(0,0,0,0.02), 0 8px 24px rgba(0,0,0,0.08), 0 24px 48px rgba(0,0,0,0.06)',
          borderRadius: 4,
        }}
      >
        <div className="flex justify-between items-start mb-10">
          <div>
            <h1
              className="text-[26px] font-bold mb-1"
              style={{ color: accent, letterSpacing: '-0.02em' }}
            >
              {document.documentType === 'quotation' ? 'Quotation' : 'Proposal'}
            </h1>
            <p className="text-[13px] text-[#8A8880] tabular-nums">
              #{document.documentNumber}
            </p>
          </div>
          <div className="text-right text-[13px] text-[#8A8880] leading-relaxed">
            <p>Issued {new Date(document.issueDate).toLocaleDateString()}</p>
            {document.validUntil && (
              <p>Valid until {new Date(document.validUntil).toLocaleDateString()}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 mb-10">
          <div>
            <p
              className="text-[10px] font-semibold uppercase text-[#B0AEA5] mb-2"
              style={{ letterSpacing: '0.08em' }}
            >
              Your business
            </p>
            <p className="font-semibold text-[15px] mb-0.5">
              {business?.data.name || 'Your business name'}
            </p>
            {business?.data.contactPerson && (
              <p className="text-[13px] text-[#4A4944]">{business.data.contactPerson}</p>
            )}
            {business?.data.email && (
              <p className="text-[13px] text-[#8A8880] mt-1">{business.data.email}</p>
            )}
            {business?.data.phone && (
              <p className="text-[13px] text-[#8A8880]">{business.data.phone}</p>
            )}
            {business?.data.address && (
              <p className="text-[13px] text-[#8A8880] whitespace-pre-line">
                {business.data.address}
              </p>
            )}
          </div>
          <div>
            <p
              className="text-[10px] font-semibold uppercase text-[#B0AEA5] mb-2"
              style={{ letterSpacing: '0.08em' }}
            >
              Client
            </p>
            <p className="font-semibold text-[15px] mb-0.5">
              {client?.data.companyName || 'Client name'}
            </p>
            {client?.data.contactPerson && (
              <p className="text-[13px] text-[#4A4944]">{client.data.contactPerson}</p>
            )}
            {client?.data.email && (
              <p className="text-[13px] text-[#8A8880] mt-1">{client.data.email}</p>
            )}
            {client?.data.address && (
              <p className="text-[13px] text-[#8A8880] whitespace-pre-line">
                {client.data.address}
              </p>
            )}
          </div>
        </div>

        <table className="w-full text-[13px] mb-6 border-collapse">
          <thead>
            <tr style={{ borderBottom: `2px solid ${accent}` }}>
              <th className="text-left pb-2.5 font-semibold text-[#8A8880] text-[11px] uppercase" style={{ letterSpacing: '0.06em' }}>
                Service
              </th>
              <th className="text-right pb-2.5 font-semibold text-[#8A8880] text-[11px] uppercase w-16" style={{ letterSpacing: '0.06em' }}>
                Qty
              </th>
              <th className="text-right pb-2.5 font-semibold text-[#8A8880] text-[11px] uppercase w-28" style={{ letterSpacing: '0.06em' }}>
                Rate
              </th>
              <th className="text-right pb-2.5 font-semibold text-[#8A8880] text-[11px] uppercase w-28" style={{ letterSpacing: '0.06em' }}>
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {pricing?.data.items.length ? (
              pricing.data.items.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #F0EFEA' }}>
                  <td className="py-3">{item.description || '—'}</td>
                  <td className="py-3 text-right tabular-nums">{item.quantity}</td>
                  <td className="py-3 text-right tabular-nums">
                    {formatCurrency(item.rate, document.currency)}
                  </td>
                  <td className="py-3 text-right tabular-nums font-medium">
                    {formatCurrency(item.quantity * item.rate, document.currency)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="py-8 text-center text-[#B0AEA5]">
                  No line items yet
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex justify-end mb-10">
          <div className="w-64 text-[13px] space-y-2">
            <div className="flex justify-between text-[#8A8880]">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatCurrency(totals.subtotal, document.currency)}</span>
            </div>
            {totals.discountAmount > 0 && (
              <div className="flex justify-between text-[#8A8880]">
                <span>Discount</span>
                <span className="tabular-nums">
                  -{formatCurrency(totals.discountAmount, document.currency)}
                </span>
              </div>
            )}
            {totals.taxAmount > 0 && (
              <div className="flex justify-between text-[#8A8880]">
                <span>{pricing?.data.tax?.name ?? 'Tax'}</span>
                <span className="tabular-nums">
                  {formatCurrency(totals.taxAmount, document.currency)}
                </span>
              </div>
            )}
            <div
              className="flex justify-between font-bold text-[16px] pt-3 mt-1"
              style={{ borderTop: `2px solid ${accent}`, color: accent }}
            >
              <span>Total</span>
              <span className="tabular-nums">
                {formatCurrency(totals.grandTotal, document.currency)}
              </span>
            </div>
          </div>
        </div>

        {(notes?.data.text || notes?.data.paymentTerms) && (
          <div
            className="text-[12px] text-[#8A8880] pt-5 space-y-2 leading-relaxed"
            style={{ borderTop: '1px solid #F0EFEA' }}
          >
            {notes.data.text && <p className="whitespace-pre-line">{notes.data.text}</p>}
            {notes.data.paymentTerms && (
              <p>
                <span className="font-semibold text-[#4A4944]">Payment terms: </span>
                {notes.data.paymentTerms}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
