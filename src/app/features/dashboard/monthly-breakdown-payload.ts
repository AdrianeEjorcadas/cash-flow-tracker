import { CategoryBreakdownPayload } from "./category-breakdown-payload";

export interface MonthlyBreakdownPayload{
    month: Date,
    categories: CategoryBreakdownPayload[]
}