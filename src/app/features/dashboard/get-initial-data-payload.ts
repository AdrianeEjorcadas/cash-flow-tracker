export interface GetInitialDataPayload{
  userId: string;        // Guid as string
  startDate: string;     // ISO 8601 string with offset
  endDate: string;       // ISO 8601 string with offset
}