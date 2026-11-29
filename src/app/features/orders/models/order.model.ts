export interface OrderItem {
  productId: number;
  name: string;
  brand: string;
  imageUrl: string;
  price: number;
  quantity: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  total: number;
}
