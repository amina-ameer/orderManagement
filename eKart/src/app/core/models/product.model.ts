export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stockQuantity: number;
  description: string;
  category: string;
  createdDate: string; // ISO date string
}