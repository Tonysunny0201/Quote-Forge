// src/store/documentStore.ts
//
// Single source of truth for the document currently being edited.
// Persists to IndexedDB (via idb-keyval) so work survives a refresh,
// matching the "local-first, no account" requirement.

import { create } from 'zustand';
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware';
import { get as idbGet, set as idbSet, del as idbDel } from 'idb-keyval';
import {
  createBlankQuotation,
  type ModularDocument,
  type DocumentBlock,
  type BusinessDetailsBlock,
  type ClientDetailsBlock,
  type PricingTableBlock,
  type NotesBlock,
  type PricingItem,
  isPricingTableBlock,
} from '../types/document';

// Adapts idb-keyval's async API to Zustand's persist StateStorage interface.
const indexedDbStorage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    return (await idbGet(name)) ?? null;
  },
  setItem: async (name: string, value: string): Promise<void> => {
    await idbSet(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    await idbDel(name);
  },
};

interface DocumentState {
  document: ModularDocument;
  isSaving: boolean;

  // Whole-document actions
  resetDocument: () => void;
  setDocumentField: <K extends keyof ModularDocument>(
    field: K,
    value: ModularDocument[K]
  ) => void;

  setTemplate: (templateId: ModularDocument['branding']['templateId']) => void;

  // Generic block update — merges `data` for the block matching `blockId`.
  updateBlockData: <T extends DocumentBlock>(
    blockId: string,
    data: Partial<T['data']>
  ) => void;

  // Pricing-table-specific helpers (the fiddly repeatable-row case)
  addPricingItem: (blockId: string) => void;
  updatePricingItem: (
    blockId: string,
    itemId: string,
    patch: Partial<PricingItem>
  ) => void;
  removePricingItem: (blockId: string, itemId: string) => void;
  setDiscount: (
    blockId: string,
    discount: PricingTableBlock['data']['discount']
  ) => void;
  setTax: (blockId: string, tax: PricingTableBlock['data']['tax']) => void;

  // Convenience getters (not persisted, computed from `document.blocks`)
  getBusinessDetailsBlock: () => BusinessDetailsBlock | undefined;
  getClientDetailsBlock: () => ClientDetailsBlock | undefined;
  getPricingTableBlock: () => PricingTableBlock | undefined;
  getNotesBlock: () => NotesBlock | undefined;
}

export const useDocumentStore = create<DocumentState>()(
  persist(
    (set, get) => ({
      document: createBlankQuotation(),
      isSaving: false,

      resetDocument: () => set({ document: createBlankQuotation() }),

      setDocumentField: (field, value) =>
        set((state) => ({
          document: {
            ...state.document,
            [field]: value,
            updatedAt: new Date().toISOString(),
          },
        })),

      setTemplate: (templateId) =>
        set((state) => ({
          document: {
            ...state.document,
            branding: { ...state.document.branding, templateId },
            updatedAt: new Date().toISOString(),
          },
        })),

      updateBlockData: (blockId, data) =>
        set((state) => ({
          document: {
            ...state.document,
            updatedAt: new Date().toISOString(),
            blocks: state.document.blocks.map((block) =>
              block.id === blockId
                ? { ...block, data: { ...block.data, ...data } }
                : block
            ) as DocumentBlock[],
          },
        })),

      addPricingItem: (blockId) =>
        set((state) => ({
          document: {
            ...state.document,
            updatedAt: new Date().toISOString(),
            blocks: state.document.blocks.map((block) => {
              if (block.id !== blockId || !isPricingTableBlock(block)) {
                return block;
              }
              const newItem: PricingItem = {
                id: crypto.randomUUID(),
                description: '',
                quantity: 1,
                rate: 0,
              };
              return {
                ...block,
                data: { ...block.data, items: [...block.data.items, newItem] },
              };
            }),
          },
        })),

      updatePricingItem: (blockId, itemId, patch) =>
        set((state) => ({
          document: {
            ...state.document,
            updatedAt: new Date().toISOString(),
            blocks: state.document.blocks.map((block) => {
              if (block.id !== blockId || !isPricingTableBlock(block)) {
                return block;
              }
              return {
                ...block,
                data: {
                  ...block.data,
                  items: block.data.items.map((item) =>
                    item.id === itemId ? { ...item, ...patch } : item
                  ),
                },
              };
            }),
          },
        })),

      removePricingItem: (blockId, itemId) =>
        set((state) => ({
          document: {
            ...state.document,
            updatedAt: new Date().toISOString(),
            blocks: state.document.blocks.map((block) => {
              if (block.id !== blockId || !isPricingTableBlock(block)) {
                return block;
              }
              return {
                ...block,
                data: {
                  ...block.data,
                  items: block.data.items.filter((item) => item.id !== itemId),
                },
              };
            }),
          },
        })),

      setDiscount: (blockId, discount) =>
        set((state) => ({
          document: {
            ...state.document,
            updatedAt: new Date().toISOString(),
            blocks: state.document.blocks.map((block) =>
              block.id === blockId && isPricingTableBlock(block)
                ? { ...block, data: { ...block.data, discount } }
                : block
            ),
          },
        })),

      setTax: (blockId, tax) =>
        set((state) => ({
          document: {
            ...state.document,
            updatedAt: new Date().toISOString(),
            blocks: state.document.blocks.map((block) =>
              block.id === blockId && isPricingTableBlock(block)
                ? { ...block, data: { ...block.data, tax } }
                : block
            ),
          },
        })),

      getBusinessDetailsBlock: () =>
        get().document.blocks.find(
          (b): b is BusinessDetailsBlock => b.type === 'business-details'
        ),
      getClientDetailsBlock: () =>
        get().document.blocks.find(
          (b): b is ClientDetailsBlock => b.type === 'client-details'
        ),
      getPricingTableBlock: () =>
        get().document.blocks.find(isPricingTableBlock),
      getNotesBlock: () =>
        get().document.blocks.find((b): b is NotesBlock => b.type === 'notes'),
    }),
    {
      name: 'quotecraft-current-document',
      storage: createJSONStorage(() => indexedDbStorage),
      // Only persist the document itself — isSaving is transient UI state.
      partialize: (state) => ({ document: state.document }),
    }
  )
);
