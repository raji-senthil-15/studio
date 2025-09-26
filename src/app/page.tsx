import Header from '@/components/header';
import DashboardCards from '@/components/dashboard-cards';
import { getSales } from '@/lib/actions';
import { SalesDataTable } from '@/components/sales-data-table';
import { Suspense } from 'react';
import Loading from './loading';

export default function Home() {
  return (
    <Suspense fallback={<Loading />}>
      <PageContent />
    </Suspense>
  );
}

async function PageContent() {
  const salesData = await getSales();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <DashboardCards allSales={salesData} />
        <div className="rounded-lg border shadow-sm">
          <SalesDataTable data={salesData} />
        </div>
      </main>
    </div>
  );
}
