import React, { useState } from "react";

interface SearchProps {
  onSearch: (term: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [searchInput, setSearchInput] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchInput(value);
    onSearch(value);
  };
  return (
    <div className="flex items-center justify-center w-full max-w-md mx-auto">
      <div className="relative w-full">
        <input
          type="text"
          placeholder="Search products..."
          value={searchInput}
          onChange={handleInputChange}
          className="w-full px-9 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="absolute inset-y-0 left-0 flex items-center pl-3">
          <svg
            className="w-5 h-5  text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35m-3.15 1.85A7.5 7.5 0 1117.5 6.75a7.5 7.5 0 01-4.5 12.75z"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Search;
