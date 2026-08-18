// src/components/forms/NotesForm.tsx

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDocumentStore } from '../../store/documentStore';
import { notesSchema, type NotesFormValues } from '../../lib/schemas';
import { EditorSection, Field, inputClass } from '../editor/EditorSection';

export const NotesForm = () => {
  const block = useDocumentStore((s) => s.getNotesBlock());
  const updateBlockData = useDocumentStore((s) => s.updateBlockData);

  const { register, watch, reset } = useForm<NotesFormValues>({
    resolver: zodResolver(notesSchema),
    defaultValues: block?.data,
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
    <EditorSection
      title="Notes & terms"
      defaultOpen={false}
      icon={
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      }
    >
      <Field label="Notes">
        <textarea className={inputClass} rows={3} {...register('text')} />
      </Field>
      <Field label="Payment terms">
        <textarea
          className={inputClass}
          rows={2}
          placeholder="e.g. 50% advance, balance on delivery"
          {...register('paymentTerms')}
        />
      </Field>
    </EditorSection>
  );
};
