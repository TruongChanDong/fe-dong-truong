import { Product } from "./product";

export interface AddCartButtonProps {
  product: Product | null;
  // children?: React.ReactNode;
  // className?: string;
}

export interface ViewDetailButtonProps {
  product: Product;
}

export type ButtonProps = React.ButtonHTMLAttributes<
  HTMLButtonElement | HTMLAnchorElement
> & {
  to?: string;
  productId?: string;
};
