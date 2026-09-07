import { ManagementPage } from '@/components/management-page';
export default function P() {
  return (
    <ManagementPage
      title="Payments"
      description="Track customer payments, payouts, refunds, and invoices."
      items={['Customer payments', 'Provider payouts', 'Refund requests', 'Invoices']}
    />
  );
}
