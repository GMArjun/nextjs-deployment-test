"use client";

import React from "react";
import DatePicker from "react-datepicker";
import { format, parse } from "date-fns";
import "react-datepicker/dist/react-datepicker.css";

interface DateFieldProps {
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  showAsterisk?: boolean;
  min?: string;
  max?: string;
}

export const DateField: React.FC<DateFieldProps> = ({
  label,
  value,
  onChange,
  error,
  showAsterisk,
  min,
  max,
}) => {
  const selectedDate = value ? parse(value, "yyyy-MM", new Date()) : null;

  return (
    <div className="flex flex-col gap-1 w-[300px]">
      {label && (
        <label className="text-sm font-semibold text-gray-800">
          {label}
          {showAsterisk && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <DatePicker
        selected={selectedDate}
        onChange={(date: Date | null) => {
          if (!date) {
            onChange?.("");
          } else {
            onChange?.(format(date, "yyyy-MM"));
          }
        }}
        dateFormat="yyyy-MM"
        showMonthYearPicker
        placeholderText="YYYY-MM"
        minDate={min ? parse(min, "yyyy-MM", new Date()) : undefined}
        maxDate={max ? parse(max, "yyyy-MM", new Date()) : undefined}
        className={`
          w-full rounded-full border bg-white px-3 py-2 text-sm
          focus:outline-hidden focus:ring-2 focus:ring-gxs-nebula-500
          ${error ? "border-red-500" : "border-gxs-nebula-500"}
        `}
      />

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};
