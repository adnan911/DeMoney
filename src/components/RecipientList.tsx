import type { Recipient } from '../types';
import { Trash2, Search } from 'lucide-react';

import { useState } from 'react';

interface RecipientListProps {
    recipients: Recipient[];
    onRemove: (id: string) => void;
}

export function RecipientList({ recipients, onRemove }: RecipientListProps) {
    const [search, setSearch] = useState('');

    const filtered = recipients.filter(r =>
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.address.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-4">
            <div className="flex items-center space-x-2">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search recipients..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex h-9 w-full rounded-md border border-input bg-transparent pl-9 pr-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    />
                </div>
                <div className="text-sm text-muted-foreground">
                    Total: {filtered.length}
                </div>
            </div>

            <div className="border rounded-md">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-muted-foreground">
                        <tr>
                            <th className="px-4 py-3 font-medium">Name</th>
                            <th className="px-4 py-3 font-medium">Address</th>
                            <th className="px-4 py-3 font-medium">Amount</th>
                            <th className="px-4 py-3 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                                    No recipients found.
                                </td>
                            </tr>
                        ) : (
                            filtered.map((recipient) => (
                                <tr key={recipient.id} className="border-t hover:bg-muted/50 transition-colors">
                                    <td className="px-4 py-3 font-medium">{recipient.name}</td>
                                    <td className="px-4 py-3 font-mono text-xs">{recipient.address}</td>
                                    <td className="px-4 py-3">${recipient.amount}</td>
                                    <td className="px-4 py-3 text-right">
                                        <button
                                            onClick={() => onRemove(recipient.id)}
                                            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 text-destructive hover:bg-destructive/10 h-8 w-8"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
