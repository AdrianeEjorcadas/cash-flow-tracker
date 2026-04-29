import { Metadata } from "../metadata";
import { GetCategoryPayload } from "./get-category-payload";

export interface CategoryPagedPayload{
    categories: GetCategoryPayload[],
    metadata: Metadata
}