import { Product } from "./product";

export interface AddCartButtonProps {
  product: Product;
  children?: React.ReactNode;
  className?: string;
}
