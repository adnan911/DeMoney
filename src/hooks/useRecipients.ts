import { useState, useEffect } from 'react';
import type { Recipient } from '../types';

const STORAGE_KEY = 'payroll_recipients';

export function useRecipients() {
    const [recipients, setRecipients] = useState<Recipient[]>(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(recipients));
    }, [recipients]);

    const addRecipient = (recipient: Omit<Recipient, 'id'>) => {
        const newRecipient = { ...recipient, id: crypto.randomUUID() };
        setRecipients(prev => [...prev, newRecipient]);
    };

    const removeRecipient = (id: string) => {
        setRecipients(prev => prev.filter(r => r.id !== id));
    };

    const updateRecipient = (id: string, data: Partial<Omit<Recipient, 'id'>>) => {
        setRecipients(prev => prev.map(r => (r.id === id ? { ...r, ...data } : r)));
    };

    const clearRecipients = () => {
        setRecipients([]);
    }

    return {
        recipients,
        addRecipient,
        removeRecipient,
        updateRecipient,
        clearRecipients
    };
}
