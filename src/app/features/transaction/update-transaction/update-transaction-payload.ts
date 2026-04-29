export interface UpdateTransactionPayload{
    transactionId: string,
    userId: string,
    transactionName: string,
    categoryId: number,
    amount: number,
    transactionDate: string,
    note: string | null,
}