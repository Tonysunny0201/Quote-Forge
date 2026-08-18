// src/components/forms/PricingTableForm.tsx
//
// Line items are a repeatable, per-row-editable array — simpler to wire
// directly to the store's dedicated pricing actions than to fight
// react-hook-form's field-array API for something this fiddly.

import { useDocumentStore } from '../../store/documentStore';
import { EditorSection, Field, inputClass } from '../editor/EditorSection';
import { calculatePricingTotals, formatCurrency } from '../../lib/calculations';

export const PricingTableForm = () => {
  const block = useDocumentStore((s) => s.getPricingTableBlock());
  const addPricingItem = useDocumentStore((s) => s.addPricingItem);
  const updatePricingItem = useDocumentStore((s) => s.updatePricingItem);
  const removePricingItem = useDocumentStore((s) => s.removePricingItem);
  const setDiscount = useDocumentStore((s) => s.setDiscount);
  const setTax = useDocumentStore((s) => s.setTax);
  const currency = useDocumentStore((s) => s.document.currency);

  if (!block) return null;

  const totals = calculatePricingTotals(block);

  return (
    <EditorSection
      title="Line items"
      icon={
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      }
    >
      <div className="space-y-3">
        {block.data.items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-12 gap-2 items-start pb-3 border-b border-[color:var(--qc-border)]"
          >
            <div className="col-span-5">
              <input
                className={inputClass}
                placeholder="Description"
                value={item.description}
                onChange={(e) =>
                  updatePricingItem(block.id, item.id, {
                    description: e.target.value,
                  })
                }
              />
            </div>
            <div className="col-span-2">
              <input
                type="number"
                min={0}
                step="any"
                className={inputClass}
                placeholder="Qty"
                value={item.quantity}
                onChange={(e) =>
                  updatePricingItem(block.id, item.id, {
                    quantity: Number(e.target.value),
                  })
                }
              />
            </div>
            <div className="col-span-3">
              <input
                type="number"
                min={0}
                step="any"
                className={inputClass}
                placeholder="Rate"
                value={item.rate}
                onChange={(e) =>
                  updatePricingItem(block.id, item.id, {
                    rate: Number(e.target.value),
                  })
                }
              />
            </div>
            <div className="col-span-1 pt-2.5 text-[13px] tabular-nums text-right text-[color:var(--qc-text-secondary)]">
              {formatCurrency(item.quantity * item.rate, currency)}
            </div>
            <div className="col-span-1 pt-1.5 text-right">
              <button
                type="button"
                onClick={() => removePricingItem(block.id, item.id)}
                className="text-[color:var(--qc-text-muted)] hover:text-[#DC5B5B] transition-colors"
                aria-label="Remove item"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => addPricingItem(block.id)}
        className="mt-1 text-[13px] font-semibold hover:underline"
        style={{ color: 'var(--qc-accent)' }}
      >
        + Add item
      </button>

      <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-[color:var(--qc-border)]">
        <Field label="Discount type">
          <select
            className={inputClass}
            value={block.data.discount?.type ?? ''}
            onChange={(e) => {
              const type = e.target.value as 'percentage' | 'fixed' | '';
              if (type === '') {
                setDiscount(block.id, undefined);
              } else {
                setDiscount(block.id, {
                  type,
                  value: block.data.discount?.value ?? 0,
                });
              }
            }}
          >
            <option value="">No discount</option>
            <option value="percentage">Percentage</option>
            <option value="fixed">Fixed amount</option>
          </select>
        </Field>
        <Field label="Discount value">
          <input
            type="number"
            min={0}
            step="any"
            className={inputClass}
            disabled={!block.data.discount}
            value={block.data.discount?.value ?? 0}
            onChange={(e) =>
              block.data.discount &&
              setDiscount(block.id, {
                ...block.data.discount,
                value: Number(e.target.value),
              })
            }
          />
        </Field>

        <Field label="Tax name">
          <input
            className={inputClass}
            placeholder="e.g. GST"
            value={block.data.tax?.name ?? ''}
            onChange={(e) =>
              setTax(block.id, {
                name: e.target.value,
                rate: block.data.tax?.rate ?? 0,
              })
            }
          />
        </Field>
        <Field label="Tax rate (%)">
          <input
            type="number"
            min={0}
            step="any"
            className={inputClass}
            value={block.data.tax?.rate ?? 0}
            onChange={(e) =>
              setTax(block.id, {
                name: block.data.tax?.name ?? 'Tax',
                rate: Number(e.target.value),
              })
            }
          />
        </Field>
      </div>

      <div className="mt-4 pt-4 border-t border-[color:var(--qc-border)] text-[13px] space-y-1.5">
        <div className="flex justify-between text-[color:var(--qc-text-secondary)]">
          <span>Subtotal</span>
          <span className="tabular-nums">{formatCurrency(totals.subtotal, currency)}</span>
        </div>
        {totals.discountAmount > 0 && (
          <div className="flex justify-between text-[color:var(--qc-text-secondary)]">
            <span>Discount</span>
            <span className="tabular-nums">-{formatCurrency(totals.discountAmount, currency)}</span>
          </div>
        )}
        {totals.taxAmount > 0 && (
          <div className="flex justify-between text-[color:var(--qc-text-secondary)]">
            <span>{block.data.tax?.name ?? 'Tax'}</span>
            <span className="tabular-nums">{formatCurrency(totals.taxAmount, currency)}</span>
          </div>
        )}
        <div
          className="flex justify-between font-semibold pt-2 mt-1 text-[14px] border-t border-[color:var(--qc-border)]"
          style={{ color: 'var(--qc-accent-text)' }}
        >
          <span>Total</span>
          <span className="tabular-nums">{formatCurrency(totals.grandTotal, currency)}</span>
        </div>
      </div>
    </EditorSection>
  );
};
