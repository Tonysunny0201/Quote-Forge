// src/components/editor/EditorPanel.tsx

import { BusinessDetailsForm } from '../forms/BusinessDetailsForm';
import { ClientDetailsForm } from '../forms/ClientDetailsForm';
import { PricingTableForm } from '../forms/PricingTableForm';
import { NotesForm } from '../forms/NotesForm';

export const EditorPanel = () => {
  return (
    <div
      className="h-full overflow-y-auto px-5 py-5"
      style={{ backgroundColor: 'var(--qc-editor-bg)' }}
    >
      <div className="mb-5 px-1">
        <h2 className="text-[17px] font-bold text-[color:var(--qc-text-primary)]">
          Editor
        </h2>
        <p className="text-[13px] text-[color:var(--qc-text-secondary)] mt-0.5">
          Configure document details
        </p>
      </div>
      <BusinessDetailsForm />
      <ClientDetailsForm />
      <PricingTableForm />
      <NotesForm />
    </div>
  );
};
