

export type QuotasFilterModel = {
    code: number | null,
    permitType: number | null,
    permitKind: number | null,
    exchangeType: number | null,
    status: number | null,
    minDate: string,
    maxDate: string
}