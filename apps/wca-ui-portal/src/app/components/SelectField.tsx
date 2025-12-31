"use client";

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
interface SelectOption {
  label: string;
  value: string;
}

interface SelectFieldProps {
  label?: string;
  error?: string;
  options: SelectOption[];
  className?: string;
  wrapperClassName?: string;
  showAsterisk?: boolean;
  placeholder?: string;
  name?: string;
  id?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  label,
  error,
  disabled,
  options,
  className = "",
  wrapperClassName = "",
  showAsterisk = false,
  placeholder = "Select",
  name,
  id,
  value,
  defaultValue,
  required,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [selectedValue, setSelectedValue] = useState(
    value ?? defaultValue ?? "",
  );

  const selectRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [position, setPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);
    }
  }, [value]);

  const calculatePosition = () => {
    if (!selectRef.current) return;

    const rect = selectRef.current.getBoundingClientRect();

    setPosition({
      top: rect.bottom + window.scrollY + 4,
      left: rect.left + window.scrollX,
      width: rect.width,
    });
  };

  const toggleDropdown = () => {
    if (disabled) return;

    if (!isOpen) {
      calculatePosition();
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(e.target as Node) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const update = () => calculatePosition();

    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    setSelectedValue(optionValue);
    setIsOpen(false);

    if (onChange) {
      const syntheticEvent = {
        target: { name: name || "", value: optionValue },
        currentTarget: { name: name || "", value: optionValue },
      } as React.ChangeEvent<HTMLSelectElement>;

      onChange(syntheticEvent);
    }
  };

  const selectedOption = options.find((o) => o.value === selectedValue);
  const displayText = selectedOption?.label ?? placeholder;

  return (
    <div className={clsx("w-full", wrapperClassName)}>
      {label && (
        <label
          htmlFor={id || name}
          className="mb-1 block text-sm font-semibold text-gray-900"
        >
          {label}
          {showAsterisk && <span className="ml-0.5 text-red-500">*</span>}
        </label>
      )}

      <div ref={selectRef} className="relative">
        {/* Trigger */}
        <button
          type="button"
          id={id}
          disabled={disabled}
          onClick={toggleDropdown}
          className={clsx(
            "w-full rounded-full border border-gxs-nebula-500 bg-white px-3 py-2 pr-10 text-left text-sm transition-all",
            "focus:outline-hidden focus:ring-2 focus:ring-gxs-nebula-500",
            disabled && "cursor-not-allowed opacity-60",
            error && "border-red-500 focus:ring-red-500",
            !selectedOption && "text-gray-400",
            className,
          )}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-required={required}
        >
          <span className="block truncate">{displayText}</span>
        </button>

        <ChevronDownIcon
          className={clsx(
            "pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500 transition-transform",
            isOpen && "rotate-180",
          )}
        />

        {/* Hidden input for form */}
        <input
          type="hidden"
          name={name}
          value={selectedValue}
          required={required}
        />
      </div>

      {/* Error */}
      {error && (
        <p className="mt-1 pl-3 text-xs font-medium text-red-600">{error}</p>
      )}

      {/* Dropdown Portal */}
      {mounted &&
        isOpen &&
        createPortal(
          <div
            ref={dropdownRef}
            style={{
              position: "absolute",
              top: position.top,
              left: position.left,
              width: position.width,
            }}
            className="z-9999 max-h-60 overflow-auto rounded-[20px] border border-gray-200 bg-white p-2 shadow-lg"
            role="listbox"
          >
            {options.map((option) => (
              <div
                key={option.value}
                role="option"
                aria-selected={selectedValue === option.value}
                onClick={() => handleSelect(option.value)}
                className={clsx(
                  "cursor-pointer rounded-[12px] px-3 py-2 text-sm transition-colors",
                  "hover:bg-gxs-nebula-500/10",
                  selectedValue === option.value &&
                    "bg-gxs-nebula-50 text-gxs-nebula-700",
                )}
              >
                {option.label}
              </div>
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
};
