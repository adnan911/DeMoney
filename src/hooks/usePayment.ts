import { useAccount, useDisconnect, useWriteContract, useBalance } from 'wagmi';
import { parseUnits, stringToHex, pad } from 'viem';
import { TIP20_ABI } from '../lib/abis';
import type { Recipient } from '../types/payroll';
import { useState } from 'react';

const TEMPO_USDC_ADDRESS = '0x20c0000000000000000000000000000000000001';

export function usePayment() {
    const { address, isConnected, chain } = useAccount();
    const { disconnect } = useDisconnect();
    const { writeContractAsync } = useWriteContract();
    const { data: balance } = useBalance({ address });

    const [isProcessing, setIsProcessing] = useState(false);
    const [currentRecipient, setCurrentRecipient] = useState<string | null>(null);

    const payRecipients = async (recipients: Recipient[]) => {
        if (!isConnected) return;
        setIsProcessing(true);

        try {
            for (const recipient of recipients) {
                setCurrentRecipient(recipient.name);

                const memo = "Payroll";
                const hexMemo = pad(stringToHex(memo), { size: 32 });

                await writeContractAsync({
                    address: TEMPO_USDC_ADDRESS,
                    abi: TIP20_ABI,
                    functionName: 'transferWithMemo',
                    args: [
                        recipient.address as `0x${string}`,
                        parseUnits(String(recipient.amount), 6),
                        hexMemo
                    ],
                });
            }
            alert('All payments completed successfully!');
        } catch (error) {
            console.error('Payment failed', error);
            alert('Payment sequence interrupted or failed. Check console for details.');
        } finally {
            setIsProcessing(false);
            setCurrentRecipient(null);
        }
    };

    return {
        address,
        isConnected,
        isProcessing,
        currentRecipient,
        balance,
        chain,
        disconnect,
        payRecipients
    };
}
