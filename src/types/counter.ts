// import { CartItem } from "./cart";

export interface CounterProps {
  productId?: string;
  initialValue?: number;
  onChange?: (value: number) => void;
}
