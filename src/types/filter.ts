
export interface UseFilterProps {
  start: number;
  end: number;
  total: number;
  itemsPerPage: number;
  sortBy: string;
  onItemsPerPageChange: (value: number) => void;
  onSortByChange: (value: string) => void;
}
