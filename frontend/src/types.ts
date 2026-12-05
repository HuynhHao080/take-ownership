export interface Product {
  id: string;
  name: string;
  category: string;
  grade: string;
  battery: number | null;
  price: number;
  stock: number;
  description: string;
  image: string | null;
}

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface OrderSummary {
  id: number;
  code: string;
  customer_name: string;
  phone: string;
  total: number;
  status: string;
  created_at: string;
}

export interface Quote {
  subtotal: number;
  shipping_fee: number;
  total: number;
}
