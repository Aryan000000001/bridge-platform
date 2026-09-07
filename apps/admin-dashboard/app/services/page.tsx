import { ManagementPage } from '@/components/management-page';
export default function P() {
  return (
    <ManagementPage
      title="Services"
      description="Manage categories, subcategories, and UI pricing."
      items={['Electrical', 'Plumbing', 'AC & cooling', 'Home cleaning']}
    />
  );
}
