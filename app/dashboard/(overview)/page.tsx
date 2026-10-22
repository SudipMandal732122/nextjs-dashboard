import { Card } from '@/app/ui/dashboard/cards';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
<<<<<<< HEAD
import { 
  fetchCardData,
  fetchLatestInvoices,
} from '@/app/lib/data';

import { Suspense } from 'react';
import { 
  RevenueChartSkeleton ,
  LatestInvoicesSkeleton,

} from '@/app/ui/skeletons';

export default async function Page() {

    const latestInvoices = await fetchLatestInvoices();
    const { 
      numberOfCustomers, 
      numberOfInvoices,
      totalPaidInvoices, 
      totalPendingInvoices 
    } = await fetchCardData();
=======
import { Suspense } from 'react';
import { 
  RevenueChartSkeleton,
  LatestInvoicesSkeleton, 
  CardsSkeleton,
} from '@/app/ui/skeletons';
import CardWrapper from '@/app/ui/dashboard/cards';

export default async function Page() {

>>>>>>> c1118368d1c0ecff05443b30086e91289f804100
  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
<<<<<<< HEAD
        <Card title="Collected" value={totalPaidInvoices} type="collected" />
        <Card title="Pending" value={totalPendingInvoices} type="pending" />
        <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
        <Card
          title="Total Customers"
          value={numberOfCustomers}
          type="customers"
        />
=======
        <Suspense fallback={ <CardsSkeleton/> }>
          <CardWrapper/>
        </Suspense>
        
>>>>>>> c1118368d1c0ecff05443b30086e91289f804100
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <Suspense fallback={<RevenueChartSkeleton />}>
          <RevenueChart />
        </Suspense>
<<<<<<< HEAD
        <Suspense fallback={<LatestInvoicesSkeleton/> }>
          <LatestInvoices  />
=======
        <Suspense fallback={<LatestInvoicesSkeleton/>}>
          <LatestInvoices  />        
>>>>>>> c1118368d1c0ecff05443b30086e91289f804100
        </Suspense>
        
      </div>
    </main>
  );
}