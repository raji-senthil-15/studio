import type { Timestamp } from "firebase/firestore";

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
