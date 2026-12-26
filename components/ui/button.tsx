import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva("inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-50", {
  variants: {
    variant: { default: "bg-indigo-600 text-white shadow hover:bg-indigo-700", outline: "border border-border bg-background hover:bg-muted", secondary: "bg-muted text-foreground hover:bg-muted/80", ghost: "hover:bg-muted", destructive: "bg-rose-600 text-white hover:bg-rose-700" },
    size: { default: "h-10 px-4 py-2", sm: "h-9 rounded-lg px-3", lg: "h-11 rounded-xl px-6", icon: "size-10" }
  }, defaultVariants: { variant: "default", size: "default" }
});
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props}/>);
Button.displayName = "Button";
