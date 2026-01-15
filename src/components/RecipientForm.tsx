
import React, { useState } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { recipientSchema, type RecipientFormData } from '../lib/schemas';
import { z } from 'zod';

interface RecipientFormProps {
  onAdd: (data: RecipientFormData) => void;
}

export function RecipientForm({ onAdd }: RecipientFormProps) {
  const [formData, setFormData] = useState<RecipientFormData>({
    name: '',
    address: '',
    amount: ''
  });
  const [errors, setErrors] = useState<Partial<Record<keyof RecipientFormData, string>>>({});

  const validateField = (name: keyof RecipientFormData, value: string) => {
    try {
      recipientSchema.shape[name].parse(value);
      setErrors(prev => ({ ...prev, [name]: undefined }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors(prev => ({ ...prev, [name]: error.errors[0].message }));
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    validateField(id as keyof RecipientFormData, value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const validData = recipientSchema.parse(formData);
      onAdd(validData);
      setFormData({ name: '', address: '', amount: '' });
      setErrors({});
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach(err => {
          if (err.path[0]) newErrors[err.path[0].toString()] = err.message;
        });
        setErrors(newErrors);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg bg-card text-card-foreground shadow-sm">
      <h2 className="text-lg font-semibold">Add Recipient</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium leading-none">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Alice"
            value={formData.name}
            onChange={handleChange}
            className={cn(
              "flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
              errors.name ? "border-destructive focus-visible:ring-destructive" : "border-input"
            )}
          />
          {errors.name && <span className="text-xs text-destructive flex items-center"><AlertCircle className="h-3 w-3 mr-1" />{errors.name}</span>}
        </div>
        <div className="space-y-2">
          <label htmlFor="address" className="text-sm font-medium leading-none">Wallet Address</label>
          <input
            id="address"
            type="text"
            placeholder="0x..."
            value={formData.address}
            onChange={handleChange}
            className={cn(
              "flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
              errors.address ? "border-destructive focus-visible:ring-destructive" : "border-input"
            )}
          />
          {errors.address && <span className="text-xs text-destructive flex items-center"><AlertCircle className="h-3 w-3 mr-1" />{errors.address}</span>}
        </div>
        <div className="space-y-2">
          <label htmlFor="amount" className="text-sm font-medium leading-none">Amount (USDC)</label>
          <div className="flex gap-2">
            <div className="flex-1 space-y-2">
              <input
                id="amount"
                type="number"
                placeholder="0.00"
                value={formData.amount}
                onChange={handleChange}
                className={cn(
                  "flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
                  errors.amount ? "border-destructive focus-visible:ring-destructive" : "border-input"
                )}
              />
              {errors.amount && <span className="text-xs text-destructive flex items-center"><AlertCircle className="h-3 w-3 mr-1" />{errors.amount}</span>}
            </div>
            <button
              type="submit"
              className={cn(
                "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
                "bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2 self-start"
              )}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

