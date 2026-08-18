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
    <EditorSection title="Notes & terms" defaultOpen={false}>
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
