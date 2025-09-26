'use client';

import { useState, useTransition } from 'react';
import { Award, Bot, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { identifyTopProduct } from '@/ai/flows/top-product-identification';
import type { Sale } from '@/lib/definitions';
import { Badge } from './ui/badge';

export default function TopProductCard({ allSales }: { allSales: Sale[] }) {
  const [topProduct, setTopProduct] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleIdentifyTopProduct = () => {
    startTransition(async () => {
      if (allSales.length === 0) {
        setTopProduct("No sales data available to determine the top product.");
        return;
      }

      const salesDataForAI = allSales.map(sale => ({
        productName: sale.productName,
        price: sale.price,
        quantity: sale.quantity,
        totalAmount: sale.totalAmount,
        salesDate: sale.salesDate.toISOString(),
      }));

      try {
        const result = await identifyTopProduct(salesDataForAI);
        setTopProduct(result.topProduct);
      } catch (error) {
        console.error('Error identifying top product:', error);
        setTopProduct('Failed to identify top product. Please try again.');
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Bot className="h-6 w-6" />
          Top Product Tool
        </CardTitle>
        <CardDescription>
          Use AI to find your best-selling product based on all sales records.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {topProduct && (
          <div className="flex items-center justify-center rounded-md border bg-muted/50 p-4">
            <div className="flex items-center gap-3">
              <Award className="h-8 w-8 text-accent" />
              <div className='text-center'>
                <p className="text-sm text-muted-foreground">Top Product</p>
                <p className="text-xl font-bold font-headline">{topProduct}</p>
              </div>
            </div>
          </div>
        )}
        <Button onClick={handleIdentifyTopProduct} disabled={isPending} className="w-full">
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Find Top Product'
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
