// src/components/forms/BusinessDetailsForm.tsx

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDocumentStore } from '../../store/documentStore';
import {
  businessDetailsSchema,
  type BusinessDetailsFormValues,
} from '../../lib/schemas';
import { EditorSection, Field, inputClass } from '../editor/EditorSection';

export const BusinessDetailsForm = () => {
  const block = useDocumentStore((s) => s.getBusinessDetailsBlock());
  const updateBlockData = useDocumentStore((s) => s.updateBlockData);

  const {
    register,
    watch,
    reset,
    formState: { errors },
  } = useForm<BusinessDetailsFormValues>({
    resolver: zodResolver(businessDetailsSchema),
    defaultValues: block?.data,
    mode: 'onBlur',
  });

  // Keep the form in sync if the block changes externally (e.g. reset).
  useEffect(() => {
    if (block) reset(block.data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [block?.id]);

  // Push every keystroke to the store (debounced auto-save happens at the
  // persist layer, so this can be immediate).
  useEffect(() => {
    const subscription = watch((values) => {
      if (block) updateBlockData(block.id, values);
    });
    return () => subscription.unsubscribe();
  }, [watch, block, updateBlockData]);

  if (!block) return null;

  return (
    <EditorSection
      title="Business details"
      icon={
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21h18M5 21V7l8-4v18M13 21V11l6 3v7M9 9v.01M9 12v.01M9 15v.01" />
        </svg>
      }
    >
      <div className="mb-4">
        <label className="w-16 h-16 rounded-lg border-2 border-dashed flex items-center justify-center cursor-pointer transition-colors border-[color:var(--qc-border-strong)] hover:border-[color:var(--qc-accent)] bg-[color:var(--qc-bg)]">
          <svg className="w-5 h-5 text-[color:var(--qc-text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M4 8h.01M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" />
          </svg>
          <input type="file" accept="image/*" className="hidden" />
        </label>
        <span className="block text-[12px] mt-1.5 text-[color:var(--qc-text-secondary)]">
          Upload logo
        </span>
      </div>
      <Field label="Business name" error={errors.name?.message}>
        <input className={inputClass} {...register('name')} />
      </Field>
      <Field label="Contact person">
        <input className={inputClass} {...register('contactPerson')} />
      </Field>
      <Field label="Email" error={errors.email?.message}>
        <input type="email" className={inputClass} {...register('email')} />
      </Field>
      <Field label="Phone">
        <input className={inputClass} {...register('phone')} />
      </Field>
      <Field label="Website">
        <input className={inputClass} {...register('website')} />
      </Field>
      <Field label="Address">
        <textarea
          className={inputClass}
          rows={2}
          {...register('address')}
        />
      </Field>
      <Field label="Tax ID / GSTIN">
        <input className={inputClass} {...register('taxId')} />
      </Field>
    </EditorSection>
  );
};
