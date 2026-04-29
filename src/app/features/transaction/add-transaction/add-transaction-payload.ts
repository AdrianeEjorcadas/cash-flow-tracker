export interface AddTransactionPayload{
    userId: string,
    transactionName: string,
    categoryId: number,
    amount: number,
    transactionDate: string,
    note: string | null,
}