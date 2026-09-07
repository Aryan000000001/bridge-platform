import { ManagementPage } from '@/components/management-page';
export default function P() {
  return (
    <ManagementPage
      title="Settings"
      description="Configure administrative workspace preferences."
      items={[
        'Admin profile',
        'Roles & permissions',
        'Notification settings',
        'Security',
        'System preferences',
      ]}
    />
  );
}
