export interface GetTransactionPayload{
    transactionId: string,
    userId: string,
    categoryId: number,
    categoryName: string,
    categoryType: string,
    transactionName: string,
    amount: number,
    transactionDate: Date,
    note: string | null,
}