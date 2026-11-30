import DataLayout from '@/components/DataLayout';
import ROUTES from '@/constants/ROUTES';

export const metadata = {
  title: ROUTES.RANKINGS.title,
  description: ROUTES.RANKINGS.description
};

export default function Rankings() {
  return (
    <DataLayout
      title={ROUTES.RANKINGS.pageTitle}
      description={ROUTES.RANKINGS.pageDescription}
      label={ROUTES.RANKINGS.badge}
    />
  );
}
