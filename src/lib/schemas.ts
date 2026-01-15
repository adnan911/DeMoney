import { z } from 'zod';

export const recipientSchema = z.object({
    name: z.string().min(1, "Name is required"),
    address: z.string().regex(/^0x[a-fA-F0-9]{40}$/, "Invalid EVM address"),
    amount: z.string().regex(/^\d+(\.\d+)?$/, "Invalid amount").refine(val => parseFloat(val) > 0, "Amount must be greater than 0"),
});

export type RecipientFormData = z.infer<typeof recipientSchema>;
