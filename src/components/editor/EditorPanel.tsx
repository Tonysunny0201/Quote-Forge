// src/components/editor/EditorPanel.tsx

import { BusinessDetailsForm } from '../forms/BusinessDetailsForm';
import { ClientDetailsForm } from '../forms/ClientDetailsForm';
import { PricingTableForm } from '../forms/PricingTableForm';
import { NotesForm } from '../forms/NotesForm';

export const EditorPanel = () => {
  return (
    <div
      className="h-full overflow-y-auto px-5 py-5"
      style={{ backgroundColor: 'var(--qc-bg)' }}
    >
      <BusinessDetailsForm />
      <ClientDetailsForm />
      <PricingTableForm />
      <NotesForm />
    </div>
  );
};
