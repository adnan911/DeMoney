import type { Payroll } from "../types/payroll";

const KEY = "payroll_splitter_data";

export function loadPayroll(): Payroll {
    try {
        const json = localStorage.getItem(KEY);
        return json ? JSON.parse(json) : [];
    } catch {
        return [];
    }
}

export function savePayroll(payroll: Payroll) {
    try {
        localStorage.setItem(KEY, JSON.stringify(payroll));
    } catch { }
}
