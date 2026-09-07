import { ManagementPage } from '@/components/management-page';
export default function P() {
  return (
    <ManagementPage
      title="Disputes"
      description="Review customer complaints, provider responses, and resolution status."
      items={[
        'BR-47902 · Payment concern',
        'BR-47811 · Service quality',
        'BR-47782 · Schedule issue',
      ]}
    />
  );
}
