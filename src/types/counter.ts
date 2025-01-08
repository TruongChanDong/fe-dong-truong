import { CartItem } from "./cart";

export interface CounterProps {
  className?: string; // Tùy chỉnh style tổng thể
  buttonStyle?: string;
  items?: CartItem[]; // Tùy chỉnh style của nút
}
