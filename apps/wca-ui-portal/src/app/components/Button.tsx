import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline-solid";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary:
      "bg-gxs-nebula-500 text-gxs-milkyway-500 hover:bg-gxs-nebula-600 active:bg-gxs-nebula-700 focus-visible:ring-gxs-nebula-500 w-[200px]",
    secondary:
      "bg-secondary-100 text-secondary-900 hover:bg-secondary-200 focus-visible:ring-secondary-500 w-[200px]",
    "outline-solid":
      "border-gxs-nebula-500 bg-white text-gxs-nebula-500 hover:bg-gxs-nebula-50 focus-visible:ring-gxs-nebula-500 w-[200px]",
  };

  const sizes = {
    sm: "h-8 px-3 py-2 text-sm",
    md: "h-10 px-4 py-2 text-base",
    lg: "h-12 px-8 py-4 text-lg",
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
