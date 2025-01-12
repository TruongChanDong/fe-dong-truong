import { useState } from "react";

const useFilter = () => {
  const [itemsPerPage, setItemsPerPage] = useState(16);
  const [sortBy, setSortBy] = useState("default");

  const handleItemsPerPageChange = (value: number) => {
    setItemsPerPage(value);
  };

  const handleSortByChange = (value: string) => {
    setSortBy(value);
  };

  return { itemsPerPage, sortBy, handleItemsPerPageChange, handleSortByChange };
};

export default useFilter;
