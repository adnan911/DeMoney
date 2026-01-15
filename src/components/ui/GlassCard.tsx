
import React from 'react';
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    variant?: 'default' | 'orange';
}

export function GlassCard({ children, className, variant = 'default', ...props }: GlassCardProps) {
    return (
        <div
            className={cn(
                "p-6 shadow-lg transition-all duration-300 hover:scale-[1.01]",
                variant === 'default' ? "glass-card" : "glass-panel-orange",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
