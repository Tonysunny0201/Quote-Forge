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
    : {
        subtotal: 0,
        discountAmount: 0,
        taxAmount: 0,
        grandTotal: 0,
      };

  const accent = document.branding.primaryColor;
  const template = document.branding.templateId; // 'minimal' | 'modern' | 'corporate'
  const docLabel = document.documentType === 'quotation' ? 'QUOTE' : 'PROPOSAL';

  const formattedDate = new Date(document.issueDate).toLocaleDateString(
    undefined,
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }
  );

  return (
    <div
      className="h-full overflow-auto flex justify-center py-8"
      style={{ backgroundColor: 'var(--qc-bg)' }}
    >
      <div
        id="document-preview-page"
        className="relative bg-white text-[#172033] overflow-hidden"
        style={{
          width: A4_WIDTH,
          minHeight: A4_HEIGHT,
          padding: template === 'corporate' ? 0 : template === 'minimal' ? '42px 46px' : '34px 38px',
          fontFamily: document.branding.fontFamily,
          boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.08)',
        }}
      >
        {/* =========================================================
            CORPORATE: solid banner header (replaces watermark + header)
        ========================================================= */}
        {template === 'corporate' && (
          <div
            className="flex justify-between items-center px-[38px] py-[26px] mb-[26px]"
            style={{ backgroundColor: accent }}
          >
            <div className="flex items-center gap-3">
              {business?.data.logoDataUri ? (
                <img
                  src={business.data.logoDataUri}
                  alt=""
                  className="w-9 h-9 object-contain bg-white rounded-sm"
                />
              ) : (
                <div className="w-9 h-9 rounded-sm bg-white/20" />
              )}
              <div>
                <p className="font-bold text-[13px] leading-[16px] text-white">
                  {business?.data.name || 'Your business name'}
                </p>
                {business?.data.email && (
                  <p className="text-[9px] leading-[13px] text-white/80">
                    {business.data.email}
                  </p>
                )}
              </div>
            </div>
            <div className="text-right">
              <p
                className="font-black uppercase text-[16px] text-white"
                style={{ letterSpacing: '0.04em' }}
              >
                {docLabel}
              </p>
              <p className="text-[9px] text-white/80 tabular-nums mt-[2px]">
                #{document.documentNumber}
              </p>
            </div>
          </div>
        )}

        <div style={{ padding: template === 'corporate' ? '0 38px 34px' : 0 }}>
          {/* =========================================================
              WATERMARK — modern only
          ========================================================= */}
          {template === 'modern' && (
            <span
              className="absolute top-[28px] right-[38px] font-black uppercase select-none"
              style={{
                fontSize: 42,
                lineHeight: 1,
                letterSpacing: '-0.05em',
                color: '#E5E9E8',
              }}
            >
              {docLabel}
            </span>
          )}

          {/* =========================================================
              HEADER — modern & minimal (corporate has its own banner above)
          ========================================================= */}
          {template !== 'corporate' && (
            <div
              className="relative flex justify-between"
              style={{
                paddingBottom: 24,
                borderBottom: template === 'minimal' ? `1.5px solid ${accent}` : '1px solid #EEF0F2',
              }}
            >
              {/* LEFT */}
              <div className="relative z-10">
                {template === 'modern' &&
                  (business?.data.logoDataUri ? (
                    <img
                      src={business.data.logoDataUri}
                      alt=""
                      className="w-9 h-9 object-contain mb-2"
                    />
                  ) : (
                    <div className="w-9 h-9 mb-2 flex items-center justify-center rounded-sm bg-[#EEF4FF] text-[#7D9BC9]">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M4 8h.01M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" />
                      </svg>
                    </div>
                  ))}

                <div>
                  {template === 'minimal' && (
                    <p
                      className="text-[10px] font-semibold uppercase mb-[3px]"
                      style={{ color: accent, letterSpacing: '0.08em' }}
                    >
                      {docLabel}
                    </p>
                  )}
                  <h1 className="font-bold text-[15px] leading-[18px] text-[#172033]">
                    {business?.data.name || 'Your business name'}
                  </h1>
                  {business?.data.email && (
                    <p className="text-[9px] leading-[13px] text-[#687386]">
                      {business.data.email}
                    </p>
                  )}
                  {business?.data.phone && (
                    <p className="text-[9px] leading-[13px] text-[#687386]">
                      {business.data.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* RIGHT */}
              <div className="relative z-10 text-right pt-[34px]">
                <div className="mb-2">
                  <p
                    className="text-[7px] font-semibold uppercase text-[#8290A5]"
                    style={{ letterSpacing: '0.08em' }}
                  >
                    {template === 'minimal' ? 'No.' : 'Quote No.'}
                  </p>
                  <p className="text-[12px] leading-[15px] font-bold text-[#172033] tabular-nums">
                    #{document.documentNumber}
                  </p>
                </div>
                <div>
                  <p
                    className="text-[7px] font-semibold uppercase text-[#8290A5]"
                    style={{ letterSpacing: '0.08em' }}
                  >
                    Date
                  </p>
                  <p className="text-[10px] leading-[13px] font-semibold text-[#172033] tabular-nums">
                    {formattedDate}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================
              PREPARED FOR
          ========================================================= */}
          <div className="pt-[26px] pb-[27px]">
            <p
              className="text-[7px] font-semibold uppercase text-[#8290A5] mb-[6px]"
              style={{ letterSpacing: '0.08em' }}
            >
              {template === 'corporate' ? 'Billed to' : 'Prepared for'}
            </p>
            <p className="font-bold text-[13px] leading-[17px] text-[#172033]">
              {client?.data.companyName || 'Client name'}
            </p>
            {client?.data.contactPerson && (
              <p className="text-[9px] leading-[14px] text-[#536174]">
                Attn: {client.data.contactPerson}
              </p>
            )}
            {client?.data.email && (
              <p className="text-[9px] leading-[14px] text-[#7A8493]">
                {client.data.email}
              </p>
            )}
            {client?.data.address && (
              <p className="text-[9px] leading-[14px] text-[#7A8493] whitespace-pre-line">
                {client.data.address}
              </p>
            )}
          </div>

          {/* =========================================================
              PRICING TABLE
          ========================================================= */}
          <table
            className="w-full border-collapse text-[9px]"
            style={{ border: template === 'corporate' ? '1px solid #E7E5E0' : 'none' }}
          >
            <thead>
              <tr
                style={{
                  backgroundColor:
                    template === 'modern' ? '#EEF2FC' : template === 'corporate' ? accent : 'transparent',
                  borderBottom: template === 'minimal' ? `1.5px solid ${accent}` : undefined,
                }}
              >
                {['Description', 'Qty', 'Rate', 'Amount'].map((h, i) => (
                  <th
                    key={h}
                    className={`px-[10px] py-[8px] font-semibold text-[7px] uppercase ${
                      i === 0 ? 'text-left' : 'text-right'
                    }`}
                    style={{
                      letterSpacing: '0.06em',
                      color: template === 'corporate' ? '#FFFFFF' : '#71809A',
                      border: template === 'corporate' ? '1px solid #E7E5E0' : undefined,
                      width: i === 1 ? 55 : i === 2 ? 80 : i === 3 ? 85 : undefined,
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {pricing?.data.items.length ? (
                pricing.data.items.map((item) => (
                  <tr
                    key={item.id}
                    style={{
                      borderBottom: template === 'corporate' ? undefined : '1px solid #F0F2F4',
                    }}
                  >
                    <td
                      className="px-[10px] py-[12px] align-top"
                      style={{ border: template === 'corporate' ? '1px solid #E7E5E0' : undefined }}
                    >
                      <div className="font-semibold text-[10px] leading-[14px] text-[#172033]">
                        {item.description || '—'}
                      </div>
                    </td>
                    <td
                      className="px-[10px] py-[12px] text-right align-top tabular-nums text-[#334155]"
                      style={{ border: template === 'corporate' ? '1px solid #E7E5E0' : undefined }}
                    >
                      {item.quantity}
                    </td>
                    <td
                      className="px-[10px] py-[12px] text-right align-top tabular-nums text-[#334155]"
                      style={{ border: template === 'corporate' ? '1px solid #E7E5E0' : undefined }}
                    >
                      {formatCurrency(item.rate, document.currency)}
                    </td>
                    <td
                      className="px-[10px] py-[12px] text-right align-top tabular-nums font-semibold text-[#172033]"
                      style={{ border: template === 'corporate' ? '1px solid #E7E5E0' : undefined }}
                    >
                      {formatCurrency(item.quantity * item.rate, document.currency)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-[#A0A8B5]">
                    No line items yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* =========================================================
              BOTTOM AREA
          ========================================================= */}
          <div className="flex justify-between mt-[210px]">
            {/* NOTES */}
            <div className="w-[52%] pr-8">
              {(notes?.data.text || notes?.data.paymentTerms) && (
                <>
                  <p
                    className="text-[7px] font-semibold uppercase text-[#8290A5] mb-[6px]"
                    style={{ letterSpacing: '0.08em' }}
                  >
                    Notes & Terms
                  </p>
                  {notes.data.text && (
                    <p className="text-[8px] leading-[12px] text-[#7A8493] whitespace-pre-line">
                      {notes.data.text}
                    </p>
                  )}
                  {notes.data.paymentTerms && (
                    <p className="text-[8px] leading-[12px] text-[#7A8493] mt-[5px]">
                      <span className="font-semibold text-[#536174]">Payment terms: </span>
                      {notes.data.paymentTerms}
                    </p>
                  )}
                </>
              )}
            </div>

            {/* TOTALS */}
            <div className="w-[210px] text-[9px]">
              <div className="flex justify-between mb-[7px]">
                <span className="text-[#7A8493]">Subtotal</span>
                <span className="tabular-nums text-[#334155]">
                  {formatCurrency(totals.subtotal, document.currency)}
                </span>
              </div>

              {totals.discountAmount > 0 && (
                <div className="flex justify-between mb-[7px]">
                  <span className="text-[#7A8493]">Discount</span>
                  <span className="tabular-nums text-[#334155]">
                    -{formatCurrency(totals.discountAmount, document.currency)}
                  </span>
                </div>
              )}

              <div className="flex justify-between mb-[10px]">
                <span className="text-[#7A8493]">
                  {pricing?.data.tax?.name ?? 'Tax'} ({pricing?.data.tax?.rate ?? 0}%)
                </span>
                <span className="tabular-nums text-[#334155]">
                  {formatCurrency(totals.taxAmount, document.currency)}
                </span>
              </div>

              <div
                className="flex justify-between pt-[9px]"
                style={{
                  borderTop: `1.5px solid ${accent}`,
                  color: template === 'corporate' ? '#172033' : accent,
                }}
              >
                <span className="font-bold text-[12px]">Total</span>
                <span className="font-bold text-[12px] tabular-nums">
                  {formatCurrency(totals.grandTotal, document.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};