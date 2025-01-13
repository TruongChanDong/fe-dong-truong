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
  isLiked: boolean;
  likeCount: number;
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
  likeCount: number;
  isLiked: boolean;
  likedProducts: Product[];
  likedProductIds: string[];
}

export interface CardProductProps {
  product: Product;
}
