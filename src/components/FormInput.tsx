import React from "react";

interface Props {
    label: string;
    value: string | number;
    onChange: (v: string) => void;
}

export default function FormInput({ label, value, onChange }: Props) {
    return (
        <div className="my-2">
            <label className="block font-semibold">{label}</label>
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="border p-2 rounded w-full"
            />
        </div>
    );
}
