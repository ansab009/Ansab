export type ProductCategory = 'Pasta' | 'Pizza';

export type AppPage = 'home' | 'menu' | 'checkout' | 'confirmation';

export interface Product {
  id: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  description: string;
  details: string;
  price: number;
  image: string;
  featuredNote?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderTotals {
  subtotal: number;
  tax: number;
  delivery: number;
  grandTotal: number;
  itemCount: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  instructions: string;
}

export interface OrderSnapshot {
  reference: string;
  createdAt: string;
  customer: CustomerDetails;
  items: CartItem[];
  totals: OrderTotals;
  whatsappUrl: string;
  messageText: string;
}
