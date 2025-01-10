export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  brand: string;
  stock: number;
  tags?: string[];
  sku: string;
  rating: number;
  category: string;
  availabilityStatus: string;
  shippingInformation: string;
  images: string[];
  reviews: {
    reviewerName: string;
    date: string;
    comment: string;
    rating: number;
  }[];
}

export interface ProductsListProps {
  itemsPerPage: number;
  sortBy: string;
}

export interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
}

export interface CardProductProps {
  product: Product;
}
