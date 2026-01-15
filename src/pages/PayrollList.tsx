import { useState } from 'react';
import { usePayroll } from '../context/PayrollContext';
import SearchBar from '../components/SearchBar';
import { usePayment } from '../hooks/usePayment';
import { Loader2, Wallet } from 'lucide-react';
import { useWeb3Modal } from '@web3modal/wagmi/react';
import { RecipientForm } from '../components/RecipientForm';

export default function PayrollList() {
    const { payroll, addRecipient } = usePayroll();
    const { payRecipients, isConnected, isProcessing, currentRecipient } = usePayment();
    const { open } = useWeb3Modal();
    const [query, setQuery] = useState('');

    const filtered = payroll.filter(r => r.name.toLowerCase().includes(query.toLowerCase()));
    const total = filtered.reduce((sum, r) => sum + Number(r.amount || 0), 0);

    const handlePay = async () => {
        if (!isConnected) {
            await open();
            return;
        }
        await payRecipients(filtered);
    };

    return (
        <div className="p-4 max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Payroll Recipients</h1>
                <div className="text-right">
                    <div className="text-sm text-muted-foreground">Total Batch</div>
                    <div className="text-xl font-bold">${total.toFixed(2)}</div>
                </div>
            </div>

            <RecipientForm onAdd={addRecipient} />

            <SearchBar query={query} setQuery={setQuery} />

            <div className="space-y-3">
                {filtered.map((r) => (
                    <div key={r.id} className="p-4 border rounded-lg flex justify-between items-center bg-card shadow-sm hover:shadow-md transition-shadow">
                        <div>
                            <div className="font-semibold text-lg">{r.name}</div>
                            <div className="text-xs text-muted-foreground font-mono bg-muted px-2 py-1 rounded inline-block mt-1">
                                {r.address.slice(0, 6)}...{r.address.slice(-4)}
                            </div>
                        </div>
                        <div className="font-bold text-lg text-primary">${Number(r.amount).toFixed(2)}</div>
                    </div>
                ))}
                {filtered.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-xl">
                        No recipients found matching query
                    </div>
                )}
            </div>

            <div className="pt-4 border-t sticky bottom-0 bg-background pb-4">
                <button
                    onClick={handlePay}
                    disabled={filtered.length === 0 || isProcessing}
                    className="w-full py-4 text-lg font-bold bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                    {isProcessing ? (
                        <>
                            <Loader2 className="h-6 w-6 animate-spin" />
                            Processing {currentRecipient ? `payment for ${currentRecipient}` : '...'}
                        </>
                    ) : (
                        <>
                            <Wallet className="h-6 w-6" />
                            {isConnected ? `Pay All (${filtered.length})` : 'Connect Wallet to Pay'}
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
