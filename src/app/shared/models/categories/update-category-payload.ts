export interface UpdateCategoryPayload{
    categoryId: number,
    categoryName: string | null,
    categoryType: string | null,
    userId: string
}