"use client";

import { InputHTMLAttributes, useId } from "react";

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  hideLabel?: boolean;
  onClear?: () => void;
}

export default function SearchInput({
  label,
  hideLabel = false,
  onClear,
  className = "",
  value,
  ...rest
}: SearchInputProps) {
  const id = useId();

  return (
    <div className={`relative ${className}`}>
      <label
        htmlFor={id}
        className={hideLabel ? "sr-only" : "block text-sm font-medium text-slate-700 mb-1.5"}
      >
        {label}
      </label>
      <div className="relative">
        {/* Search icon */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">
          <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
        </div>

        <input
          id={id}
          type="search"
          value={value}
          className="w-full pl-9 pr-9 py-2.5 text-sm bg-white border border-slate-300 rounded-lg
                     text-slate-900 placeholder:text-slate-400
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600 focus-visible:border-civic-600
                     transition-colors"
          {...rest}
        />

        {/* Clear button */}
        {onClear && value && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400
                       hover:text-slate-600 rounded transition-colors
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
