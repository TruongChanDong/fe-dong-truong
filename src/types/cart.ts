export interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

export interface CartState {
  items: CartItem[];
  totalQuantity: number;
}

export interface UsePriceProps {
  cartItems: CartItem[];
}

export interface CartProduct {
  id: string;
  title: string;
  price: number;
  brand: string;
  stock: number;
  rating: number;
  tags: string[];
  availabilityStatus: string;
  shippingInformation: string;
  reviews: {
    reviewerName: string;
    date: string;
    comment: string;
    rating: number;
  }[];
  image: string;
}
