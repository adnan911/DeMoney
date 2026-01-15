import { createConfig, WagmiProvider, http } from 'wagmi';
import { tempoTestnet } from '../lib/tempoChain';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';

// Simplified config to prevent Web3Modal crashes due to missing Project ID
const config = createConfig({
    chains: [tempoTestnet],
    transports: {
        [tempoTestnet.id]: http(),
    },
});

const queryClient = new QueryClient();

export function Web3Provider({ children }: { children: ReactNode }) {
    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        </WagmiProvider>
    );
}
