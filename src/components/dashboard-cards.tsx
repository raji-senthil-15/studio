import type { Sale } from "@/lib/definitions";
import MonthlySummaryCard from "@/components/monthly-summary-card";
import TopProductCard from "@/components/top-product-card";

type DashboardCardsProps = {
  allSales: Sale[];
};

export default function DashboardCards({ allSales }: DashboardCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-8">
      <MonthlySummaryCard allSales={allSales} />
      <TopProductCard allSales={allSales} />
    </div>
  );
}
