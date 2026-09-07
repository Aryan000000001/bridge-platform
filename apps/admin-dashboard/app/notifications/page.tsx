import { ManagementPage } from '@/components/management-page';
export default function P() {
  return (
    <ManagementPage
      title="Notifications"
      description="Create communications for the BRidge marketplace."
      items={['Push notifications', 'Email campaigns', 'SMS campaigns', 'Announcements']}
    />
  );
}
