import { parseEther } from 'viem';
import type { Recipient } from '../types/payroll';

export const tempo = {
    async sendBatchPayments(
        recipients: Recipient[],
        sendTransaction: (tx: { to: `0x${string}`; value: bigint }) => Promise<any>,
        onProgress?: (recipientName: string) => void
    ): Promise<void> {
        for (const recipient of recipients) {
            onProgress?.(recipient.name);
            await sendTransaction({
                to: recipient.address as `0x${string}`,
                value: parseEther(recipient.amount.toString()),
            });
        }
    },

    calculateTotal(recipients: Recipient[]): number {
        return recipients.reduce((sum, r) => sum + Number(r.amount || 0), 0);
    },

    validateAddress(address: string): boolean {
        return /^0x[a-fA-F0-9]{40}$/.test(address);
    }
};
