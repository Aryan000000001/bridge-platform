'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { type DefaultValues, type FieldValues, useForm, type UseFormProps } from 'react-hook-form';
import type { z } from 'zod';

export function useZodForm<TValues extends FieldValues>(
  schema: z.ZodType<TValues>,
  options?: Omit<UseFormProps<TValues>, 'resolver'> & { defaultValues?: DefaultValues<TValues> },
) {
  return useForm<TValues>({ ...options, resolver: zodResolver(schema) });
}
