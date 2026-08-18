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
    <EditorSection title="Business details">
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
