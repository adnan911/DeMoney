import { useAccount, useDisconnect, useBalance } from 'wagmi';
import { useWeb3Modal } from '@web3modal/wagmi/react';
import { Wallet } from 'lucide-react';
import { formatEther } from 'viem';
import { formatAddress } from '../utils/helpers';

export function WalletConnect() {
    const { address, isConnected } = useAccount();
    const { disconnect } = useDisconnect();
    const { open } = useWeb3Modal();
    const { data: balance } = useBalance({ address });

    if (isConnected && address) {
        return (
            <div className="flex items-center gap-4">
                {balance && (
                    <div className="text-sm font-medium">
                        Balance: {Number(formatEther(balance.value)).toFixed(4)} {balance.symbol}
                    </div>
                )}
                <button
                    onClick={() => disconnect()}
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9 px-4 py-2"
                >
                    {formatAddress(address)}
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={() => open()}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2"
        >
            <Wallet className="mr-2 h-4 w-4" />
            Connect Wallet
        </button>
    );
}
