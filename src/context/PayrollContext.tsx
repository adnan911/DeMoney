import React, { createContext, useState } from "react";
import type { Payroll } from "../types/payroll";
import { loadPayroll, savePayroll } from "../services/storage";

interface ContextProps {
    payroll: Payroll;
    setPayroll: (p: Payroll) => void;
    addRecipient: (data: { name: string; address: string; amount: string }) => void;
    removeRecipient: (id: string) => void;
    clearPayroll: () => void;
}

export const PayrollContext = createContext<ContextProps | undefined>(undefined);

export const PayrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [payroll, setPayroll] = useState<Payroll>(loadPayroll());

    React.useEffect(() => {
        savePayroll(payroll);
    }, [payroll]);

    const addRecipient = (data: { name: string; address: string; amount: string }) => {
        const newRecipient = {
            id: crypto.randomUUID(),
            ...data,
            amount: Number(data.amount)
        };
        setPayroll([...payroll, newRecipient]);
    };

    const removeRecipient = (id: string) => {
        setPayroll(payroll.filter(p => p.id !== id));
    };

    const clearPayroll = () => {
        setPayroll([]);
    };

    return (
        <PayrollContext.Provider value={{ payroll, setPayroll, addRecipient, removeRecipient, clearPayroll }}>
            {children}
        </PayrollContext.Provider>
    );
};

export const usePayroll = () => {
    const context = React.useContext(PayrollContext);
    if (context === undefined) {
        throw new Error('usePayroll must be used within a PayrollProvider');
    }
    return context;
};
