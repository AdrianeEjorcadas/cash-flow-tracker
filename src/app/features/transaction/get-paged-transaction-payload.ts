import { Metadata } from "../../shared/models/metadata";
import { GetTransactionPayload } from "./get-transaction-payload";

export interface GetPagedTransactionPayload{
    transactions: GetTransactionPayload[],
    metadata: Metadata
}
