import { useMemo } from "react";
const useFilter = ({ products, searchTerm }) => {
    const filteredProducts = useMemo(() => {
        return products.filter((product) => product.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [products, searchTerm]);
    return filteredProducts;
};
export default useFilter;
