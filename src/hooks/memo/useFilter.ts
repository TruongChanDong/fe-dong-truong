import { useMemo } from "react";
import { UseFilterProps } from "../../types/filter";

const useFilter = ({ products, searchTerm }: UseFilterProps) => {
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  return filteredProducts;
};

export default useFilter;
