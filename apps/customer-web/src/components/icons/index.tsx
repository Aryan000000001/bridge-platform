import { Check, X } from 'lucide-react';
/** Standard success glyph. */ export function SuccessIcon({ size = 18 }: { size?: number }) {
  return <Check aria-hidden="true" size={size} />;
}
/** Standard dismiss glyph. */ export function CloseIcon({ size = 18 }: { size?: number }) {
  return <X aria-hidden="true" size={size} />;
}
