// src/lib/calculations.ts
//
// Pure functions only — no UI, no store access. Given a PricingTableBlock,
// compute subtotal / discount / tax / total. Keeping this isolated means
// it's trivially testable and safe to reuse later for invoices.

import type { PricingItem, PricingTableBlock } from '../types/document';

export interface PricingTotals {
  subtotal: number;
  discountAmount: number;
  taxBase: number;
  taxAmount: number;
  grandTotal: number;
}

export const calculateItemAmount = (item: PricingItem): number =>
  item.quantity * item.rate;

export const calculateSubtotal = (items: PricingItem[]): number =>
  items.reduce((sum, item) => sum + calculateItemAmount(item), 0);

export const calculateDiscountAmount = (
  subtotal: number,
  discount?: PricingTableBlock['data']['discount']
): number => {
  if (!discount) return 0;
  if (discount.type === 'percentage') {
    return (subtotal * discount.value) / 100;
  }
  return discount.value;
};

export const calculateTaxAmount = (
  taxBase: number,
  tax?: PricingTableBlock['data']['tax']
): number => {
  if (!tax) return 0;
  return (taxBase * tax.rate) / 100;
};

// Single entry point — call this from the preview and PDF renderer so
// there's exactly one place totals can go wrong.
export const calculatePricingTotals = (
  block: PricingTableBlock
): PricingTotals => {
  const subtotal = calculateSubtotal(block.data.items);
  const discountAmount = calculateDiscountAmount(subtotal, block.data.discount);
  const taxBase = subtotal - discountAmount;
  const taxAmount = calculateTaxAmount(taxBase, block.data.tax);
  const grandTotal = taxBase + taxAmount;

  return { subtotal, discountAmount, taxBase, taxAmount, grandTotal };
};

// Sums totals across every pricing-table block in a document. Phase 1 only
// ever has one, but this keeps the door open for Phase 2 without a rewrite
// (e.g. a proposal with a "Phase 1 pricing" block and a "Phase 2 pricing"
// block, or multiple pricing tables in a modular document).
export const calculateDocumentTotals = (
  pricingBlocks: PricingTableBlock[]
): PricingTotals =>
  pricingBlocks.reduce<PricingTotals>(
    (acc, block) => {
      const t = calculatePricingTotals(block);
      return {
        subtotal: acc.subtotal + t.subtotal,
        discountAmount: acc.discountAmount + t.discountAmount,
        taxBase: acc.taxBase + t.taxBase,
        taxAmount: acc.taxAmount + t.taxAmount,
        grandTotal: acc.grandTotal + t.grandTotal,
      };
    },
    { subtotal: 0, discountAmount: 0, taxBase: 0, taxAmount: 0, grandTotal: 0 }
  );

// Basic currency formatter. Swap Intl locale/currency per document later
// if you support multi-currency in Phase 2+.
export const formatCurrency = (amount: number, currency = 'INR'): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
