'use server'

import { revalidatePath } from 'next/cache'
import { collection, addDoc, getDocs, deleteDoc, doc, Timestamp, orderBy, query } from 'firebase/firestore'
import { z } from 'zod'

import { db } from '@/lib/firebase'
import type { Sale, SaleFirestoreData, SaleFormValues } from '@/lib/definitions'

const SaleSchema = z.object({
  productName: z.string().min(1, { message: "Product name is required." }),
  price: z.coerce.number().positive({ message: "Price must be a positive number." }),
  quantity: z.coerce.number().int().positive({ message: "Quantity must be a positive integer." }),
  salesDate: z.date(),
});

export async function addSale(validatedData: SaleFormValues) {
  const validatedFields = SaleSchema.safeParse(validatedData);

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Failed to create sale due to validation errors.',
    }
  }

  try {
    const { productName, price, quantity, salesDate } = validatedFields.data
    const totalAmount = price * quantity;
    await addDoc(collection(db, 'sales'), {
      productName,
      price,
      quantity,
      totalAmount,
      salesDate: Timestamp.fromDate(salesDate),
    });
  } catch (error) {
    console.error('Database Error:', error);
    return { success: false, message: 'Failed to create sale.' };
  }

  revalidatePath('/');
  return { success: true, message: 'Sale added successfully.' };
}

export async function getSales(): Promise<Sale[]> {
  try {
    const salesCollection = collection(db, 'sales');
    const q = query(salesCollection, orderBy('salesDate', 'desc'));
    const salesSnapshot = await getDocs(q);
    const salesList = salesSnapshot.docs.map(doc => {
      const data = doc.data() as SaleFirestoreData;
      return {
        id: doc.id,
        ...data,
        salesDate: data.salesDate.toDate(),
      };
    });
    return salesList;
  } catch (error) {
    console.error('Database Error:', error);
    // In a real app, you might want to handle this more gracefully
    throw new Error('Failed to fetch sales data.');
  }
}

export async function deleteSale(id: string) {
  try {
    await deleteDoc(doc(db, 'sales', id));
    revalidatePath('/');
    return { message: 'Sale deleted successfully.' };
  } catch (error) {
    console.error('Database Error:', error);
    return { message: 'Failed to delete sale.' };
  }
}
