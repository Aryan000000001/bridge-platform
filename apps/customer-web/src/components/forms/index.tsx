'use client';

import { Eye, EyeOff, Search } from 'lucide-react';
import {
  useId,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { cn } from '@/lib/cn';

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string };
const fieldClass =
  'w-full rounded-xl border border-field-border bg-field px-3 py-2.5 text-sm text-ink placeholder:text-placeholder outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/25 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:opacity-60';
/** Labeled text input with accessible error messaging. */ export function Input({
  label,
  error,
  id,
  className,
  ...props
}: FieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className="space-y-1.5">
      {label ? (
        <label className="text-sm font-medium" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <input
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={cn(fieldClass, className)}
        id={inputId}
        {...props}
      />
      {error ? (
        <p className="text-sm text-rose-600" id={`${inputId}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
/** Password input with a visibility toggle. */ export function PasswordInput(props: FieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Input {...props} type={visible ? 'text' : 'password'} />
      <button
        aria-label={visible ? 'Hide password' : 'Show password'}
        className="absolute bottom-2.5 right-3 text-muted transition-colors hover:text-ink"
        onClick={() => setVisible(!visible)}
        type="button"
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
/** Search input with a leading search icon. */ export function SearchInput({
  className,
  ...props
}: FieldProps) {
  return (
    <div className="relative">
      <Search aria-hidden="true" className="absolute left-3 top-3 text-placeholder" size={18} />
      <Input className={cn('pl-10', className)} type="search" {...props} />
    </div>
  );
}
/** Telephone input configured for mobile number keyboards. */ export function PhoneInput(
  props: FieldProps,
) {
  return <Input autoComplete="tel" inputMode="tel" type="tel" {...props} />;
}
/** Controlled one-character OTP input group. */ export function OTPInput({
  length = 6,
  value = '',
  onChange,
  disabled,
}: {
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
}) {
  const update = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const next = value.split('');
    next[index] = event.target.value.replace(/\D/g, '').slice(-1);
    onChange?.(next.join('').slice(0, length));
  };
  return (
    <div aria-label="One-time password" className="flex gap-2">
      {Array.from({ length }, (_, index) => (
        <input
          aria-label={`Digit ${index + 1}`}
          className={cn(fieldClass, 'h-11 w-11 px-0 text-center text-lg')}
          disabled={disabled}
          inputMode="numeric"
          key={index}
          maxLength={1}
          onChange={(event) => update(index, event)}
          value={value[index] ?? ''}
        />
      ))}
    </div>
  );
}
/** Multi-line text field. */ export function Textarea({
  label,
  error,
  id,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className="space-y-1.5">
      {label ? (
        <label className="text-sm font-medium" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <textarea
        aria-invalid={Boolean(error)}
        className={cn(fieldClass, 'min-h-28 resize-y', className)}
        id={inputId}
        {...props}
      />
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
    </div>
  );
}
/** Native select with consistent field styling. */ export function Select({
  label,
  id,
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label?: string }) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  return (
    <div className="space-y-1.5">
      {label ? (
        <label className="text-sm font-medium" htmlFor={selectId}>
          {label}
        </label>
      ) : null}
      <select className={cn(fieldClass, className)} id={selectId} {...props}>
        {children}
      </select>
    </div>
  );
}
/** Accessible checkbox control. */ export function Checkbox({
  label,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const id = useId();
  return (
    <label className="flex items-center gap-2 text-sm" htmlFor={id}>
      <input
        className={cn('h-4 w-4 rounded border-field-border text-brand focus:ring-brand', className)}
        id={id}
        type="checkbox"
        {...props}
      />
      {label}
    </label>
  );
}
/** Accessible radio control. */ export function Radio({
  label,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const id = useId();
  return (
    <label className="flex items-center gap-2 text-sm" htmlFor={id}>
      <input
        className={cn('h-4 w-4 border-field-border text-brand focus:ring-brand', className)}
        id={id}
        type="radio"
        {...props}
      />
      {label}
    </label>
  );
}
/** Checked-state switch control. */ export function Switch({
  checked,
  onCheckedChange,
  disabled,
  label,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  label: string;
}) {
  const id = useId();
  return (
    <label className="flex items-center gap-3 text-sm font-medium" htmlFor={id}>
      <button
        aria-checked={checked}
        className={cn(
          'relative h-6 w-11 rounded-full transition-colors disabled:opacity-50',
          checked ? 'bg-brand' : 'bg-slate-300 dark:bg-slate-700',
        )}
        disabled={disabled}
        id={id}
        onClick={() => onCheckedChange(!checked)}
        role="switch"
        type="button"
      >
        <span
          className={cn(
            'absolute top-1 h-4 w-4 rounded-full bg-white transition-transform',
            checked ? 'translate-x-6' : 'translate-x-1',
          )}
        />
      </button>
      {label}
    </label>
  );
}
