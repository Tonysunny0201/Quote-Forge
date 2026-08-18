// src/types/document.ts
//
// Core data model for QuoteCraft.
//
// Built on the block-array model from day one (so Phase 2's drag-and-drop
// builder is additive, not a migration). Phase 1 only ever renders these
// blocks in a FIXED order via the editor form — there is no "+ Add Block"
// UI yet. The array shape is what buys us that flexibility later for free.

// ---------------------------------------------------------------------------
// Shared primitives
// ---------------------------------------------------------------------------

export type BlockCategory = 'basic' | 'business' | 'commercial' | 'layout';

export type DocumentType = 'quotation' | 'proposal';

export type Alignment = 'left' | 'center' | 'right';

export interface BaseBlock {
  id: string;
  type: BlockType;
  category: BlockCategory;
  title: string;
  isVisible: boolean;
}

// ---------------------------------------------------------------------------
// Phase 1 block types
//
// Only the blocks needed for the Quotation MVP. Proposal-only blocks
// (scope-list, timeline, payment-schedule, signature-block, etc.) are
// intentionally left out for now — add them when Phase 2 starts, the
// DocumentBlock union just grows.
// ---------------------------------------------------------------------------

export type BlockType =
  | 'business-details'
  | 'client-details'
  | 'pricing-table'
  | 'notes';

export interface BusinessDetailsBlock extends BaseBlock {
  type: 'business-details';
  category: 'business';
  data: {
    name: string;
    logoDataUri?: string;
    contactPerson?: string;
    email: string;
    phone?: string;
    website?: string;
    address?: string;
    taxId?: string;
    bank?: {
      accountName: string;
      accountNumber: string;
      bankName: string;
      ifscOrSwift: string;
    };
  };
}

export interface ClientDetailsBlock extends BaseBlock {
  type: 'client-details';
  category: 'business';
  data: {
    companyName: string;
    contactPerson: string;
    email: string;
    phone?: string;
    address?: string;
    taxId?: string;
  };
}

export interface PricingItem {
  id: string;
  description: string;
  quantity: number;
  unit?: string;
  rate: number;
}

export interface PricingTableBlock extends BaseBlock {
  type: 'pricing-table';
  category: 'commercial';
  data: {
    items: PricingItem[];
    discount?: {
      type: 'percentage' | 'fixed';
      value: number;
    };
    tax?: {
      name: string;
      rate: number; // e.g. 18 for 18% GST
    };
  };
}

export interface NotesBlock extends BaseBlock {
  type: 'notes';
  category: 'basic';
  data: {
    text: string;
    paymentTerms?: string;
  };
}

export type DocumentBlock =
  | BusinessDetailsBlock
  | ClientDetailsBlock
  | PricingTableBlock
  | NotesBlock;

// ---------------------------------------------------------------------------
// Branding / theme
// ---------------------------------------------------------------------------

export interface BrandingSettings {
  primaryColor: string;
  fontFamily: 'Inter' | 'Roboto' | 'Poppins' | 'DM Sans';
  logoAlignment: Alignment;
  borderRadius: 'none' | 'sm' | 'md' | 'lg';
  templateId: 'minimal' | 'modern' | 'corporate';
}

export const DEFAULT_BRANDING: BrandingSettings = {
  primaryColor: '#0f766e', // teal
  fontFamily: 'Inter',
  logoAlignment: 'left',
  borderRadius: 'md',
  templateId: 'modern',
};

// ---------------------------------------------------------------------------
// Top-level document
// ---------------------------------------------------------------------------

export interface ModularDocument {
  id: string;
  documentType: DocumentType;
  documentNumber: string; // e.g. QT-2026-001
  issueDate: string;
  validUntil?: string;
  currency: string;

  // The document's content is entirely defined by this array's order.
  // Phase 1 renders it fixed; Phase 2 makes it drag-and-drop.
  blocks: DocumentBlock[];

  branding: BrandingSettings;

  createdAt: string;
  updatedAt: string;
}

// ---------------------------------------------------------------------------
// Type guards (handy in components/calculations to narrow the union)
// ---------------------------------------------------------------------------

export const isPricingTableBlock = (
  block: DocumentBlock
): block is PricingTableBlock => block.type === 'pricing-table';

export const isBusinessDetailsBlock = (
  block: DocumentBlock
): block is BusinessDetailsBlock => block.type === 'business-details';

export const isClientDetailsBlock = (
  block: DocumentBlock
): block is ClientDetailsBlock => block.type === 'client-details';

// ---------------------------------------------------------------------------
// Factory for a blank Phase 1 quotation
// ---------------------------------------------------------------------------

export const createBlankQuotation = (): ModularDocument => {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    documentType: 'quotation',
    documentNumber: `QT-${new Date().getFullYear()}-001`,
    issueDate: now,
    currency: 'INR',
    branding: DEFAULT_BRANDING,
    createdAt: now,
    updatedAt: now,
    blocks: [
      {
        id: crypto.randomUUID(),
        type: 'business-details',
        category: 'business',
        title: 'Your business',
        isVisible: true,
        data: { name: '', email: '' },
      },
      {
        id: crypto.randomUUID(),
        type: 'client-details',
        category: 'business',
        title: 'Client details',
        isVisible: true,
        data: { companyName: '', contactPerson: '', email: '' },
      },
      {
        id: crypto.randomUUID(),
        type: 'pricing-table',
        category: 'commercial',
        title: 'Line items',
        isVisible: true,
        data: { items: [] },
      },
      {
        id: crypto.randomUUID(),
        type: 'notes',
        category: 'basic',
        title: 'Notes & terms',
        isVisible: true,
        data: { text: '' },
      },
    ],
  };
};
