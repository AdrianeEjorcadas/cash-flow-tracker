export interface Metadata {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalCount: number;

  // If your API includes these values:
  hasPrevious: boolean;
  hasNextPage: boolean;
}