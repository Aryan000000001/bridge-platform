import { ManagementPage } from '@/components/management-page';
export default function P() {
  return (
    <ManagementPage
      title="Reports"
      description="Generate operational reports (UI only)."
      items={['Revenue report', 'Booking report', 'Provider report', 'Customer report']}
    />
  );
}
