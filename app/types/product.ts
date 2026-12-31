export default interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
}

export interface CartItem extends Product {
  qty: number;
}
