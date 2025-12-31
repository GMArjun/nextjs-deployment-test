import React from "react";
import clsx from "clsx";

interface CheckboxFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  wrapperClassName?: string;
  showAsterisk?: boolean;
}

export const CheckboxField: React.FC<CheckboxFieldProps> = ({
  label,
  error,
  disabled,
  showAsterisk = false,
  wrapperClassName = "",
  className = "",
  id,
  name,
  ...props
}) => {
  const inputId = id || name || label?.replace(/\s+/g, "-").toLowerCase();

  return (
    <div className={clsx("w-full", wrapperClassName)}>
      <label
        htmlFor={inputId}
        className="flex items-center gap-2 text-sm font-semibold text-gray-800 cursor-pointer"
      >
        <input
          id={inputId}
          name={name}
          type="checkbox"
          disabled={disabled}
          {...props}
          className={clsx(
            "h-4 w-4 rounded-sm border-gxs-nebula-500",
            "accent-gxs-nebula-500",
            "focus:ring-gxs-nebula-500 focus:outline-hidden",
            disabled && "cursor-not-allowed opacity-60",
            error && "border-red-500 accent-red-500 focus:ring-red-500",
            className,
          )}
        />
        <span>{label}</span>
        {showAsterisk && <span className="text-red-500">*</span>}
      </label>

      {error && (
        <p className="mt-1 pl-6 text-xs font-medium text-red-600">{error}</p>
      )}
    </div>
  );
};
