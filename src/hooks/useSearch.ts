import { useState } from "react";
import { useLink } from "./useLink";

const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { navigate } = useLink();
  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/product?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const clearSearch = () => setSearchQuery("");

  return {
    searchQuery,
    setSearchQuery,
    handleSearch,
    clearSearch,
  };
};

export default useSearch;
