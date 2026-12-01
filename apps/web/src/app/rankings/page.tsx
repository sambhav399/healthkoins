import DataLayout from '@/components/data/DataLayout';
import RankingsAction from '@/components/pages/rankings/RankingsAction';
import RankingsTable from '@/components/pages/rankings/RankingsTable';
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
    >
      <RankingsTable />
      <RankingsAction />
    </DataLayout>
  );
}
