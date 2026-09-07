import { ManagementPage } from '@/components/management-page';
export default function P() {
  return (
    <ManagementPage
      title="Reviews"
      description="Monitor ratings, customer reviews, and flagged content."
      items={['Recent customer reviews', 'Flagged reviews', 'Provider rating insights']}
    />
  );
}
