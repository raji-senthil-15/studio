import type { Timestamp } from "firebase/firestore";
import type { z } from 'zod';

const formSchema = z.object({
  productName: z.string().min(1, {
    message: "Product name is required.",
  }),
  price: z.coerce.number().positive({
    message: "Price must be a positive number.",
  }),
  quantity: z.coerce.number().int().positive({
    message: "Quantity must be a positive integer.",
  }),
  salesDate: z.date({
    required_error: "A sales date is required.",
  }),
});

export type SaleFormValues = z.infer<typeof formSchema>;

export type Sale = {
  id: string;
  productName: string;
  price: number;
  quantity: number;
  totalAmount: number;
  salesDate: Date;
};

export type SaleFirestoreData = Omit<Sale, 'id' | 'salesDate'> & {
  salesDate: Timestamp;
};