import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Sale } from "./definitions";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function exportToCsv(data: Sale[], filename: string) {
  if (data.length === 0) {
    alert("No data to export.");
    return;
  }
  
  // Manually specify order and headers
  const headers = ['ID', 'Product Name', 'Price', 'Quantity', 'Total Amount', 'Sales Date'];
  const keys: (keyof Sale)[] = ['id', 'productName', 'price', 'quantity', 'totalAmount', 'salesDate'];

  const csv = [
    headers.join(','),
    ...data.map(row => 
      keys.map(key => {
        const value = row[key];
        if (value instanceof Date) {
          return value.toISOString();
        }
        return JSON.stringify(value);
      }).join(',')
    )
  ].join('\r\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
