import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-green-100 text-green-700",
        secondary: "bg-yellow-100 text-yellow-700",
        popular:
          "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-sm",
        best: "bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 shadow-sm",
        outline: "border border-green-500 text-green-600 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
