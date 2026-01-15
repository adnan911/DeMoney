export interface Recipient {
    id: string;
    name: string;
    address: string;
    amount: number;
    memo?: string;
}

export type Payroll = Recipient[];
