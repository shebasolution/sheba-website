import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    asChild?: boolean;
    variant?: 'default' | 'gold' | 'brand' | 'brandGradient' | 'outline' | 'secondary' | 'ghost' | 'link' | 'danger';
    size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'default', size = 'default', asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : 'button';

        const variantStyles = {
            default: 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 shadow-sm',
            gold: 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-text,#ffffff)] font-semibold hover:brightness-110 active:brightness-95 shadow-md shadow-[var(--brand-glow,rgba(16,127,119,0.25))] transition-all',
            brand: 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-text,#ffffff)] font-semibold hover:brightness-110 active:brightness-95 shadow-md shadow-[var(--brand-glow,rgba(16,127,119,0.25))] transition-all',
            brandGradient: 'bg-[linear-gradient(135deg,var(--brand-primary,#107f77)_0%,color-mix(in_srgb,var(--brand-primary,#107f77)_68%,#06b6d4)_100%)] text-[var(--brand-text,#ffffff)] font-semibold shadow-md shadow-[var(--brand-glow,rgba(16,127,119,0.28))] hover:shadow-lg hover:brightness-110 active:brightness-95 transition-all',
            outline: 'border border-slate-300 dark:border-slate-700 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100',
            secondary: 'bg-slate-200 text-slate-900 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700',
            ghost: 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300',
            link: 'text-[var(--brand-primary,#f59e0b)] underline-offset-4 hover:underline p-0 h-auto',
            danger: 'bg-red-600 text-white hover:bg-red-500 shadow-sm',
        };

        const sizeStyles = {
            default: 'h-10 px-4 py-2 text-sm',
            sm: 'h-8 rounded-md px-3 text-xs',
            lg: 'h-12 rounded-lg px-6 text-base font-medium',
            icon: 'h-10 w-10 p-0 flex items-center justify-center',
        };

        return (
            <Comp
                className={cn(
                    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary,#f59e0b)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
                    variantStyles[variant],
                    sizeStyles[size],
                    className
                )}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';

export { Button };
