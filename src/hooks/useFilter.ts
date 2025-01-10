// import { useMemo } from "react";
// import { UseFilterProps } from "../types/filter";
// import { useFetchProducts } from "./useProduct";
// import usePage from "./usePage"; // Import usePage hook

// export const useFilter = ({
//   product,
//   itemsPerPage,
//   sortBy,
//   start,
//   end,
//   total,
//   onItemsPerPageChange,
//   onSortByChange,
// }: UseFilterProps) => {
//   const { products } = useFetchProducts();

//   // Sắp xếp sản phẩm
//   const sortedProducts = useMemo(() => {
//     if (sortBy === "price-asc") {
//       return [...products].sort((a, b) => a.price - b.price);
//     } else if (sortBy === "price-desc") {
//       return [...products].sort((a, b) => b.price - a.price);
//     } else if (sortBy === "rating") {
//       return [...products].sort((a, b) => b.rating - a.rating);
//     }
//     return products;
//   }, [products, sortBy]);

//   const { currentProduct, totalPages, currentPage, handlePageChange } = usePage(
//     {
//       products: sortedProducts,
//       currentPage: 1,
//       productsPerPage: itemsPerPage,
//     }
//   );

//   return {
//     currentProduct,
//     totalPages,
//     currentPage,
//     handlePageChange,
//     product,
//     start,
//     end,
//     total,
//     onItemsPerPageChange,
//     onSortByChange,
//   };
// };
