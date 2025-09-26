'use client';

import { useState, useTransition, useMemo } from 'react';
import { Bot, Loader2 } from 'lucide-react';
import { startOfMonth, isWithinInterval } from 'date-fns';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { generateMonthlySalesSummary } from '@/ai/flows/monthly-sales-summary';
import type { Sale } from '@/lib/definitions';

export default function MonthlySummaryCard({ allSales }: { allSales: Sale[] }) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const currentMonthSales = useMemo(() => {
    const now = new Date();
    const startOfCurrentMonth = startOfMonth(now);
    return allSales.filter(sale => 
      isWithinInterval(sale.salesDate, { start: startOfCurrentMonth, end: now })
    ).map(sale => ({
      productName: sale.productName,
      price: sale.price,
      quantity: sale.quantity,
      totalAmount: sale.totalAmount,
      salesDate: sale.salesDate.toISOString(),
    }));
  }, [allSales]);

  const handleGenerateSummary = () => {
    startTransition(async () => {
      if (currentMonthSales.length === 0) {
        setSummary("No sales recorded this month to generate a summary.");
        return;
      }
      try {
        const result = await generateMonthlySalesSummary({ salesData: currentMonthSales });
        setSummary(result.summary);
      } catch (error) {
        console.error('Error generating summary:', error);
        setSummary('Failed to generate summary. Please try again.');
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Bot className="h-6 w-6" />
          Monthly Sales Summary
        </CardTitle>
        <CardDescription>
          AI-powered summary of your sales performance this month.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {summary && (
          <div className="rounded-md border bg-muted/50 p-3 text-sm">
            <p>{summary}</p>
          </div>
        )}
        <Button onClick={handleGenerateSummary} disabled={isPending} className="w-full">
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate Summary'
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
