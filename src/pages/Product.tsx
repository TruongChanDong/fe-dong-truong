import { useState } from "react";
import Header from "../components/Header";
import ProductList from "../components/ProductList";
import Search from "../components/Search";

const Product = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };
  return (
    <div>
      <Header />
      <Search onSearch={handleSearch} />
      <ProductList searchTerm={searchTerm} />
    </div>
  );
};

export default Product;
