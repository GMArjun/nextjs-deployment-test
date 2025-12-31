import React from "react";
import clsx from "clsx";

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
  wrapperClassName?: string;
  showAsterisk?: boolean;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  error,
  disabled,
  showAsterisk = false,
  className = "",
  wrapperClassName = "",
  ...props
}) => {
  return (
    <div className={clsx("w-full", wrapperClassName)}>
      {label && (
        <label
          htmlFor={props.id || props.name}
          className="mb-1 block text-sm font-semibold text-gray-800"
        >
          {label}
          {showAsterisk && <span className="ml-0.5 text-red-500">*</span>}
        </label>
      )}

      <div className="relative">
        <input
          disabled={disabled}
          {...props}
          className={clsx(
            "w-[300px] rounded-full border border-gxs-nebula-500 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400",
            "transition-all duration-200 focus:border-transparent focus:outline-hidden focus:ring-2 focus:ring-gxs-nebula-500",
            disabled && "cursor-not-allowed opacity-60",
            error && "border-red-500 focus:ring-red-500",
            className,
          )}
        />

        {/* Error message - absolutely positioned */}
        {error && (
          <p className="absolute left-0 top-full mt-1 whitespace-nowrap pl-[13px] text-xs font-medium text-red-600">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};
