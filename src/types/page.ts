/* eslint-disable @typescript-eslint/no-explicit-any */
export interface UsePageProps {
  products: any[];
  currentPage: number;
  productsPerPage: number;
}

export interface UsePageResult {
  currentProduct: any[];
  totalPages: number;
}
