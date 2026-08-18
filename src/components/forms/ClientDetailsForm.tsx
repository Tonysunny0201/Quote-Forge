// src/components/forms/ClientDetailsForm.tsx

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDocumentStore } from '../../store/documentStore';
import {
  clientDetailsSchema,
  type ClientDetailsFormValues,
} from '../../lib/schemas';
import { EditorSection, Field, inputClass } from '../editor/EditorSection';

export const ClientDetailsForm = () => {
  const block = useDocumentStore((s) => s.getClientDetailsBlock());
  const updateBlockData = useDocumentStore((s) => s.updateBlockData);

  const {
    register,
    watch,
    reset,
    formState: { errors },
  } = useForm<ClientDetailsFormValues>({
    resolver: zodResolver(clientDetailsSchema),
    defaultValues: block?.data,
    mode: 'onBlur',
  });

  useEffect(() => {
    if (block) reset(block.data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [block?.id]);

  useEffect(() => {
    const subscription = watch((values) => {
      if (block) updateBlockData(block.id, values);
    });
    return () => subscription.unsubscribe();
  }, [watch, block, updateBlockData]);

  if (!block) return null;

  return (
    <EditorSection title="Client details">
      <Field label="Company name" error={errors.companyName?.message}>
        <input className={inputClass} {...register('companyName')} />
      </Field>
      <Field label="Contact person" error={errors.contactPerson?.message}>
        <input className={inputClass} {...register('contactPerson')} />
      </Field>
      <Field label="Email" error={errors.email?.message}>
        <input type="email" className={inputClass} {...register('email')} />
      </Field>
      <Field label="Phone">
        <input className={inputClass} {...register('phone')} />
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
